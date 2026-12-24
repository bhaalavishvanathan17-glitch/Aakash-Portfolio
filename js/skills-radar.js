(() => {
  function initSkillsRadar() {
    const data = window.PortfolioData?.SKILLS_RADAR;
    const canvas = document.getElementById("skills-radar-canvas");
    const pillsWrap = document.getElementById("radar-category-pills");
    const detailTitle = document.getElementById("radar-detail-title");
    const detailGroup = document.getElementById("radar-detail-group");
    const detailDesc = document.getElementById("radar-detail-desc");
    const detailTools = document.getElementById("radar-detail-tools");
    const detailLevel = document.getElementById("radar-detail-level");

    if (!data || !canvas) return;

    let selectedIdx = 0;

    function selectCategory(idx) {
      selectedIdx = idx;
      const item = data[idx];
      if (!item) return;

      detailTitle.textContent = item.label;
      detailGroup.textContent = item.group;
      detailDesc.textContent = item.description;
      detailLevel.textContent = `Self-assessed level: ${item.level}/100`;
      detailTools.innerHTML = item.tools
        .map((t) => `<span class="tech-chip">${t}</span>`)
        .join("");

      pillsWrap?.querySelectorAll(".radar-pill").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === idx);
        btn.setAttribute("aria-pressed", String(i === idx));
      });
    }

    if (pillsWrap) {
      pillsWrap.innerHTML = "";
      data.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `radar-pill${idx === 0 ? " is-active" : ""}`;
        btn.textContent = item.label;
        btn.setAttribute("aria-pressed", String(idx === 0));
        btn.addEventListener("click", () => selectCategory(idx));
        pillsWrap.appendChild(btn);
      });
    }

    selectCategory(0);

    if (typeof window.Chart !== "function") return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    new window.Chart(canvas.getContext("2d"), {
      type: "radar",
      data: {
        labels: data.map((d) => d.label),
        datasets: [
          {
            label: "Self-Assessed Skill Level",
            data: data.map((d) => d.level),
            backgroundColor: "rgba(255, 140, 36, 0.24)",
            borderColor: "#ff8c24",
            borderWidth: 2.2,
            pointBackgroundColor: "#ffb347",
            pointBorderColor: "#090706",
            pointHoverBackgroundColor: "#ffffff",
            pointHoverBorderColor: "#ff8c24",
            pointRadius: 4.5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: prefersReduced ? 0 : 900 },
        onClick: (_evt, elements) => {
          if (elements && elements.length > 0) {
            selectCategory(elements[0].index);
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(14, 10, 8, 0.95)",
            borderColor: "rgba(255, 140, 36, 0.65)",
            borderWidth: 1,
            titleColor: "#ffb347",
            bodyColor: "#f7f4f0",
            callbacks: {
              label: (ctx) => `Self-assessed: ${ctx.parsed.r}/100 (Click to inspect tools)`,
            },
          },
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              color: "rgba(201, 191, 181, 0.6)",
              backdropColor: "transparent",
              font: { size: 10 },
            },
            grid: { color: "rgba(255, 155, 65, 0.16)" },
            angleLines: { color: "rgba(255, 155, 65, 0.18)" },
            pointLabels: {
              color: "#f7f4f0",
              font: { family: "Plus Jakarta Sans", size: 12, weight: "600" },
            },
          },
        },
      },
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSkillsRadar);
  } else {
    initSkillsRadar();
  }
})();
