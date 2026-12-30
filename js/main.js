/* Mischa Wright Insurance Agency — Warm & Human Preview Scripts */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const closeBtn = document.querySelector("[data-nav-close]");

  function setDrawer(open) {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle("is-open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
    if (!open) toggleBtn.focus();
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });
  }

  // 2. Interactive "What Planning Looks Like" Journey
  const journeyRoot = document.querySelector("[data-journey]");
  if (journeyRoot) {
    const tabs = Array.from(journeyRoot.querySelectorAll("[data-journey-tab]"));
    const panels = Array.from(journeyRoot.querySelectorAll("[data-journey-panel]"));
    const prevBtn = journeyRoot.querySelector("[data-journey-prev]");
    const nextBtn = journeyRoot.querySelector("[data-journey-next]");
    const counter = journeyRoot.querySelector("[data-journey-counter]");
    let current = 0;

    function activate(idx) {
      current = Math.max(0, Math.min(tabs.length - 1, idx));
      tabs.forEach((tab, i) => {
        const selected = i === current;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
      });
      panels.forEach((panel, i) => {
        panel.hidden = i !== current;
      });
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === tabs.length - 1;
      if (counter) counter.textContent = "Step " + (current + 1) + " of " + tabs.length;
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(i));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = (i + 1) % tabs.length;
          activate(next);
          tabs[next].focus();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prev = (i - 1 + tabs.length) % tabs.length;
          activate(prev);
          tabs[prev].focus();
        }
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => activate(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => activate(current + 1));
    activate(0);
  }

  // 3. FAQ Expand / Collapse All
  const faqToggle = document.querySelector("[data-faq-toggle-all]");
  if (faqToggle) {
    faqToggle.addEventListener("click", () => {
      const items = Array.from(document.querySelectorAll("details.faq-item"));
      const anyClosed = items.some((d) => !d.open);
      items.forEach((d) => { d.open = anyClosed; });
      faqToggle.textContent = anyClosed ? "Collapse all answers" : "Expand all answers";
    });
  }

  // 4. Preview-Only Form Handler (never submits anywhere)
  document.querySelectorAll("[data-preview-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const notice = form.querySelector("[data-preview-notice]");
      if (notice) {
        notice.hidden = false;
        notice.setAttribute("tabindex", "-1");
        notice.focus();
      }
    });
  });
})();
