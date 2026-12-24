(() => {
  const canvas = document.getElementById("ambient-bg");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let lastTime = 0;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const particles = Array.from({ length: 48 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 0.9 + (i % 4) * 0.65,
    vx: (0.004 + (i % 5) * 0.0025) * (i % 2 === 0 ? 1 : -0.6),
    vy: -(0.006 + (i % 6) * 0.0022),
    phase: i * 0.7,
    alpha: 0.25 + (i % 5) * 0.12,
  }));

  const beams = [
    { x1: -0.08, y1: 0.36, x2: 0.38, y2: -0.08, width: 3.2, glow: 22, speed: 0.14, offset: 0.1 },
    { x1: -0.04, y1: 0.56, x2: 0.56, y2: -0.04, width: 1.8, glow: 14, speed: 0.1, offset: 0.45 },
    { x1: 0.18, y1: 0.68, x2: 0.72, y2: 0.14, width: 1.3, glow: 12, speed: 0.12, offset: 0.75 },
    { x1: 0.48, y1: 1.06, x2: 1.08, y2: 0.46, width: 3.4, glow: 24, speed: 0.11, offset: 0.25 },
    { x1: 0.62, y1: 1.08, x2: 1.12, y2: 0.58, width: 1.6, glow: 14, speed: 0.15, offset: 0.6 },
    { x1: -0.06, y1: 0.64, x2: 0.38, y2: 1.08, width: 2.2, glow: 18, speed: 0.09, offset: 0.3 },
    { x1: 0.58, y1: -0.06, x2: 1.08, y2: 0.44, width: 2.0, glow: 16, speed: 0.13, offset: 0.85 },
  ];

  const dashGroups = [
    { x: 0.22, y: 0.22, angle: -Math.PI / 4, count: 5 },
    { x: 0.74, y: 0.72, angle: -Math.PI / 4, count: 5 },
    { x: 0.12, y: 0.62, angle: Math.PI / 4, count: 4 },
    { x: 0.84, y: 0.24, angle: Math.PI / 4, count: 4 },
  ];

  function resizeCanvas() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function drawGeometricLines() {
    ctx.save();
    ctx.strokeStyle = "rgba(255, 148, 56, 0.14)";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(width * 0.04, height * 0.74);
    ctx.lineTo(width * 0.2, height * 0.58);
    ctx.lineTo(width * 0.28, height * 0.66);
    ctx.lineTo(width * 0.14, height * 0.84);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width * 0.68, height * 0.12);
    ctx.lineTo(width * 0.86, height * 0.3);
    ctx.lineTo(width * 0.76, height * 0.42);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width * 0.62, height * 0.84);
    ctx.lineTo(width * 0.8, height * 0.66);
    ctx.lineTo(width * 0.94, height * 0.8);
    ctx.stroke();
    ctx.restore();
  }

  function drawBeams(timeSec) {
    for (const beam of beams) {
      const x1 = beam.x1 * width;
      const y1 = beam.y1 * height;
      const x2 = beam.x2 * width;
      const y2 = beam.y2 * height;

      const pulse = (timeSec * beam.speed + beam.offset) % 1;
      const pStart = Math.max(0, pulse - 0.28);
      const pEnd = Math.min(1, pulse + 0.28);

      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, "rgba(255, 110, 12, 0.04)");
      grad.addColorStop(pStart, "rgba(255, 126, 24, 0.26)");
      grad.addColorStop(pulse, "rgba(255, 212, 145, 0.92)");
      grad.addColorStop(pEnd, "rgba(255, 126, 24, 0.28)");
      grad.addColorStop(1, "rgba(255, 110, 12, 0.04)");

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = beam.width;
      ctx.shadowColor = "rgba(255, 124, 18, 0.85)";
      ctx.shadowBlur = beam.glow;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawDashGroups(timeSec) {
    for (let g = 0; g < dashGroups.length; g++) {
      const group = dashGroups[g];
      const cx = group.x * width;
      const cy = group.y * height;
      const shimmer = 0.55 + 0.45 * Math.sin(timeSec * 1.4 + g * 1.3);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(group.angle);
      ctx.shadowColor = "rgba(255, 138, 32, 0.7)";
      ctx.shadowBlur = 10;

      for (let i = 0; i < group.count; i++) {
        const alpha = (0.28 + 0.45 * shimmer) * (1 - i * 0.1);
        ctx.fillStyle = `rgba(255, 152, 52, ${alpha.toFixed(3)})`;
        ctx.fillRect(i * 15, -3, 9, 5);
      }
      ctx.restore();
    }
  }

  function drawParticles(dt, timeSec) {
    ctx.save();
    for (const p of particles) {
      if (!prefersReducedMotion) {
        p.x = (p.x + p.vx * dt + 1) % 1;
        p.y = (p.y + p.vy * dt + 1) % 1;
      }

      const px = p.x * width;
      const py = p.y * height;
      const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 2.1 + p.phase);
      const alpha = p.alpha * twinkle;

      ctx.fillStyle = `rgba(255, 178, 88, ${alpha.toFixed(3)})`;
      ctx.shadowColor = "rgba(255, 128, 22, 0.9)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderAmbient(now) {
    if (!ctx) return;
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    const timeSec = now / 1000;

    ctx.clearRect(0, 0, width, height);
    drawGeometricLines();
    drawBeams(timeSec);
    drawDashGroups(timeSec);
    drawParticles(dt, timeSec);

    if (!prefersReducedMotion && !document.hidden) {
      rafId = requestAnimationFrame(renderAmbient);
    } else {
      rafId = 0;
    }
  }

  function startAmbient() {
    if (!ctx) return;
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(renderAmbient);
    }
  }

  function setupReveals() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!submitBtn) return;

      const originalHTML = submitBtn.innerHTML;
      submitBtn.textContent = "Message Sent ✓";
      submitBtn.disabled = true;
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
      }, 2600);
    });
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    if (prefersReducedMotion) {
      requestAnimationFrame(renderAmbient);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !prefersReducedMotion) {
      startAmbient();
    } else if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  function setupMobileNav() {
    const toggle = document.getElementById("mobile-nav-toggle");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.classList.toggle("is-open", isOpen);
    }

    toggle.addEventListener("click", () => {
      setOpen(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.querySelectorAll(".resume-thumb-card[data-open-resume]").forEach((card) => {
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  resizeCanvas();
  startAmbient();
  setupReveals();
  setupContactForm();
  setupMobileNav();
})();
