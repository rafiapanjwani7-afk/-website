/**
 * ============================================================================
 * LUXE STYLE STORE - GSAP & LUXURY MOUSE CURSOR ENGINE
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const EASE_LUXE = "power3.out";
  const EASE_SMOOTH = "power2.out";
  let mm = gsap.matchMedia();

  /* --------------------------------------------------------------------------
     0. SMOOTH GSAP CUSTOM MOUSE CURSOR WITH TRAILING CIRCLE EFFECT
     -------------------------------------------------------------------------- */
  function initCustomCursor() {
    const dot = document.querySelector(".custom-cursor-dot");
    const follower = document.querySelector(".custom-cursor-follower");

    if (!dot || !follower) return;

    // Use GSAP quickTo for 60fps smooth physics tracking
    const xDotTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const yDotTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });

    const xFollowerTo = gsap.quickTo(follower, "x", { duration: 0.35, ease: "power2.out" });
    const yFollowerTo = gsap.quickTo(follower, "y", { duration: 0.35, ease: "power2.out" });

    window.addEventListener("mousemove", (e) => {
      xDotTo(e.clientX);
      yDotTo(e.clientY);

      xFollowerTo(e.clientX);
      yFollowerTo(e.clientY);
    });

    // Expand cursor circle on interactive hover items
    const attachHoverEvents = () => {
      const interactiveElements = document.querySelectorAll(
        "a, button, .filter-btn, .card, .nav-link, .btn, input"
      );

      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          document.body.classList.add("cursor-hover");
          gsap.to(follower, { scale: 1.3, duration: 0.2, ease: "power2.out" });
        });

        el.addEventListener("mouseleave", () => {
          document.body.classList.remove("cursor-hover");
          gsap.to(follower, { scale: 1, duration: 0.2, ease: "power2.out" });
        });
      });
    };

    attachHoverEvents();

    // Re-attach hover logic when new cards are dynamically added
    window.refreshCursorEvents = attachHoverEvents;
  }

  /* --------------------------------------------------------------------------
     1. PAGE LOAD & HERO ANIMATION TIMELINE
     -------------------------------------------------------------------------- */
  function initHeroAnimations() {
    const heroTl = gsap.timeline({
      defaults: { ease: EASE_LUXE, duration: 1.0 }
    });

    // Animate Navbar
    heroTl.to(".gsap-nav", {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: EASE_SMOOTH
    });

    // Hero Box Scale/Fade Entrance
    heroTl.from(
      ".gsap-hero-box",
      {
        y: 40,
        opacity: 0,
        scale: 0.96,
        duration: 1.1
      },
      "-=0.4"
    );

    // Hero Text Stagger
    heroTl.to(
      [".gsap-hero-title", ".gsap-hero-lead", ".gsap-hero-btn"],
      {
        y: 0,
        opacity: 1,
        stagger: 0.18,
        duration: 0.9
      },
      "-=0.7"
    );
  }

  /* --------------------------------------------------------------------------
     2. CATEGORY BUTTONS STAGGER ANIMATION
     -------------------------------------------------------------------------- */
  function initCategoryAnimations() {
    gsap.to(".gsap-section-title", {
      scrollTrigger: {
        trigger: ".gsap-section-title",
        start: "top 85%"
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: EASE_LUXE
    });

    gsap.to(".filter-btn", {
      scrollTrigger: {
        trigger: ".category-filters",
        start: "top 85%"
      },
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: EASE_SMOOTH
    });
  }

  /* --------------------------------------------------------------------------
     3. DYNAMIC CARD STAGGER ANIMATION (EXPOSED GLOBALLY)
     -------------------------------------------------------------------------- */
  window.animateProductCards = function () {
    const cards = gsap.utils.toArray(".product-card-anim");

    if (cards.length === 0) return;

    // Reset properties for incoming batch
    gsap.set(cards, { opacity: 0, y: 40, scale: 0.95 });

    gsap.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      stagger: {
        amount: 0.5,
        ease: EASE_SMOOTH
      },
      ease: EASE_LUXE,
      overwrite: "auto"
    });

    // Re-bind custom cursor hover listeners to newly generated cards
    if (window.refreshCursorEvents) {
      window.refreshCursorEvents();
    }

    // Re-sync ScrollTrigger bounds
    ScrollTrigger.refresh();
  };

  /* --------------------------------------------------------------------------
     4. FOOTER SCROLL REVEAL
     -------------------------------------------------------------------------- */
  function initFooterAnimations() {
    gsap.from(".gsap-footer-col", {
      scrollTrigger: {
        trigger: ".gsap-footer",
        start: "top 85%"
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: EASE_LUXE
    });
  }

  /* --------------------------------------------------------------------------
     5. BUTTON HOVER MICRO-INTERACTIONS
     -------------------------------------------------------------------------- */
  function initButtonHovers() {
    const buttons = document.querySelectorAll(".btn, .filter-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.05, duration: 0.2, ease: EASE_SMOOTH });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.2, ease: EASE_SMOOTH });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. RESPONSIVE MATCHMEDIA SETUP
     -------------------------------------------------------------------------- */
  mm.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)"
    },
    (context) => {
      let { isDesktop } = context.conditions;

      if (isDesktop) {
        initCustomCursor();
      }

      initHeroAnimations();
      initCategoryAnimations();
      window.animateProductCards();
      initFooterAnimations();
      initButtonHovers();
    }
  );
});