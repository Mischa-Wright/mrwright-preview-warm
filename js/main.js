/* Mischa Wright Insurance Agency — Warm & Human v2 Scripts */
(function () {
  "use strict";

  // 1. Sticky Header Scroll Shadow
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Drawer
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
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });
  }

  // 3. Interactive "What Planning Looks Like" Journey + Animated SVG Progress Path
  const journeyRoot = document.querySelector("[data-journey]");
  if (journeyRoot) {
    const tabs = Array.from(journeyRoot.querySelectorAll("[data-journey-tab]"));
    const panels = Array.from(journeyRoot.querySelectorAll("[data-journey-panel]"));
    const prevBtn = journeyRoot.querySelector("[data-journey-prev]");
    const nextBtn = journeyRoot.querySelector("[data-journey-next]");
    const counter = journeyRoot.querySelector("[data-journey-counter]");
    const progressPath = journeyRoot.querySelector("[data-journey-progress]");
    let pathLen = 0;

    if (progressPath && typeof progressPath.getTotalLength === "function") {
      pathLen = progressPath.getTotalLength();
      progressPath.style.strokeDasharray = String(pathLen);
      progressPath.style.strokeDashoffset = String(pathLen);
    }

    let current = 0;

    function activate(idx) {
      current = Math.max(0, Math.min(tabs.length - 1, idx));
      tabs.forEach((tab, i) => {
        const selected = i === current;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        tab.classList.toggle("is-passed", i < current);
      });
      panels.forEach((panel, i) => {
        panel.hidden = i !== current;
      });
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === tabs.length - 1;
      if (counter) counter.textContent = "Chapter " + (current + 1) + " of " + tabs.length;

      if (progressPath && pathLen > 0) {
        const frac = tabs.length > 1 ? current / (tabs.length - 1) : 1;
        progressPath.style.strokeDashoffset = String(pathLen * (1 - frac));
      }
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

  // 4. FAQ Expand/Collapse All + Category Filters
  const faqToggle = document.querySelector("[data-faq-toggle-all]");
  const faqItems = Array.from(document.querySelectorAll("details.faq-item"));
  if (faqToggle && faqItems.length) {
    faqToggle.addEventListener("click", () => {
      const visible = faqItems.filter((d) => !d.hidden);
      const anyClosed = visible.some((d) => !d.open);
      visible.forEach((d) => { d.open = anyClosed; });
      faqToggle.textContent = anyClosed ? "Collapse all answers" : "Expand all answers";
    });
  }

  const filterButtons = Array.from(document.querySelectorAll("[data-faq-filter]"));
  if (filterButtons.length && faqItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-faq-filter");
        filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        faqItems.forEach((item) => {
          const itemCat = item.getAttribute("data-cat");
          item.hidden = cat !== "all" && itemCat !== cat;
        });
      });
    });
  }

  // 5. Preview-Only Form Handler (never submits anywhere)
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

  // 6. Safe Scroll Reveal (respects prefers-reduced-motion; hard fallback guarantees visibility)
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!prefersReduced && "IntersectionObserver" in window && reveals.length) {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
    );
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        io.observe(el);
      }
    });
    // Safety fallback so nothing can ever stay invisible
    setTimeout(() => reveals.forEach((el) => el.classList.add("is-visible")), 1400);
  }
})();
