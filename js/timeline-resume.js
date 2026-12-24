(() => {
  function initTimelineAndResume() {
    const milestones = window.PortfolioData?.TIMELINE_MILESTONES || [];
    const timelineWrap = document.getElementById("career-timeline-list");
    const timelineTrack = document.getElementById("career-timeline-track");
    const timelineProgress = document.getElementById("career-timeline-progress");

    const certModal = document.getElementById("cert-modal");
    const certModalTitle = document.getElementById("cert-modal-title");
    const certModalIssuer = document.getElementById("cert-modal-issuer");
    const certModalDetails = document.getElementById("cert-modal-details");
    const certModalSkills = document.getElementById("cert-modal-skills");
    const certModalClose = document.getElementById("cert-modal-close");

    function openCertModal(cert) {
      if (!certModal || !cert) return;
      certModalTitle.textContent = cert.title;
      certModalIssuer.textContent = cert.issuer;
      certModalDetails.textContent = cert.details;
      certModalSkills.innerHTML = (cert.skills || [])
        .map((s) => `<span class="tech-chip">${s}</span>`)
        .join("");
      certModal.classList.add("is-open");
      certModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeCertModal() {
      if (!certModal) return;
      certModal.classList.remove("is-open");
      certModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (timelineWrap && milestones.length) {
      timelineWrap.innerHTML = "";
      milestones.forEach((m, index) => {
        const li = document.createElement("li");
        li.className = `jt-item${index === 0 ? " is-expanded" : ""}`;

        const techHtml = m.technologies
          .map((t) => `<span class="tech-chip">${t}</span>`)
          .join("");

        const certBtnHtml = m.certificate
          ? `<button type="button" class="btn btn-outline btn-xs jt-cert-btn" data-cert-idx="${index}">
               Preview Certificate Details
             </button>`
          : "";

        li.innerHTML = `
          <span class="jt-dot" aria-hidden="true"></span>
          <button type="button" class="jt-trigger" aria-expanded="${index === 0 ? "true" : "false"}">
            <div class="jt-head">
              <span class="jt-period">${m.period}</span>
              <span class="jt-badge">${m.badge}</span>
            </div>
            <div class="jt-title-row">
              <h3>${m.title}</h3>
              <span class="jt-chevron" aria-hidden="true">&#9662;</span>
            </div>
          </button>
          <div class="jt-body">
            <p class="jt-summary">${m.summary}</p>
            <div class="jt-tech-list">${techHtml}</div>
            ${certBtnHtml}
          </div>
        `;

        const trigger = li.querySelector(".jt-trigger");
        trigger.addEventListener("click", () => {
          const isOpen = li.classList.toggle("is-expanded");
          trigger.setAttribute("aria-expanded", String(isOpen));
        });

        const certBtn = li.querySelector(".jt-cert-btn");
        certBtn?.addEventListener("click", (e) => {
          e.stopPropagation();
          openCertModal(m.certificate);
        });

        timelineWrap.appendChild(li);
      });
    }

    // Allow clicking the visual fanned certificates on the right to preview them too
    document.querySelectorAll("[data-preview-cert]").forEach((card) => {
      card.addEventListener("click", () => {
        const key = card.dataset.previewCert;
        const found = milestones.find((m) => m.id === key);
        if (found?.certificate) openCertModal(found.certificate);
      });
    });

    certModalClose?.addEventListener("click", closeCertModal);
    certModal?.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });

    // Scroll-animated progress line on the career timeline
    function updateTimelineProgress() {
      if (!timelineTrack || !timelineProgress) return;
      const rect = timelineTrack.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.78;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, rect.height)));
      timelineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
    }

    window.addEventListener("scroll", updateTimelineProgress, { passive: true });
    window.addEventListener("resize", updateTimelineProgress, { passive: true });
    updateTimelineProgress();

    // Feature 05: Smart Resume Center
    const resumeModal = document.getElementById("resume-modal");
    const resumeOpenBtns = document.querySelectorAll("[data-open-resume]");
    const resumeCloseBtn = document.getElementById("resume-modal-close");
    const resumePrintBtns = document.querySelectorAll("[data-print-resume]");
    const resumeFrame = document.getElementById("resume-modal-frame");

    function openResumeModal() {
      if (!resumeModal) return;
      if (resumeFrame && !resumeFrame.getAttribute("src")) {
        resumeFrame.setAttribute("src", "AAKASH_S_Profile%20(2).pdf");
      }
      resumeModal.classList.add("is-open");
      resumeModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeResumeModal() {
      if (!resumeModal) return;
      resumeModal.classList.remove("is-open");
      resumeModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function printResumePDF() {
      const pdfUrl = "AAKASH_S_Profile%20(2).pdf";
      const printWin = window.open(pdfUrl, "_blank", "noopener");
      if (printWin) {
        printWin.addEventListener("load", () => {
          try {
            printWin.focus();
            printWin.print();
          } catch {
            // Browser PDF viewer provides its own print button if cross-origin/restricted
          }
        });
      } else {
        openResumeModal();
      }
    }

    resumeOpenBtns.forEach((btn) => btn.addEventListener("click", openResumeModal));
    resumePrintBtns.forEach((btn) => btn.addEventListener("click", printResumePDF));
    resumeCloseBtn?.addEventListener("click", closeResumeModal);
    resumeModal?.addEventListener("click", (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (certModal?.classList.contains("is-open")) closeCertModal();
        if (resumeModal?.classList.contains("is-open")) closeResumeModal();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTimelineAndResume);
  } else {
    initTimelineAndResume();
  }
})();
