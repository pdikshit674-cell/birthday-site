"use strict";

/*
 * Birthday Wish Site — Multi-Screen Navigation, Carousel, GSAP, Typed.js & tsParticles
 */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof gsap !== "undefined";
  const hasTyped = typeof Typed !== "undefined";
  const hasTsParticles = typeof tsParticles !== "undefined";

  // --------------------------------------------------------------------------
  // 1. Background: Twinkling Stars + Slow Floating Gold & Pink Particles
  // --------------------------------------------------------------------------
  const initNightSkyParticles = () => {
    if (prefersReducedMotion || !hasTsParticles) {
      return;
    }

    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    const commonOptions = {
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: { color: "transparent" },
      interactivity: {
        events: {
          onHover: { enable: false },
          onClick: { enable: false },
          resize: true
        }
      }
    };

    if (document.getElementById("tsparticles-stars")) {
      tsParticles.load("tsparticles-stars", {
        ...commonOptions,
        particles: {
          number: {
            value: isMobile ? 22 : 34,
            density: { enable: true, area: 900 }
          },
          color: { value: ["#fff8eb", "#fae4b4", "#e5d7fa"] },
          shape: { type: "circle" },
          size: { value: { min: 0.7, max: 1.8 } },
          opacity: {
            value: { min: 0.15, max: 0.85 },
            animation: {
              enable: true,
              speed: 0.65,
              minimumValue: 0.1,
              sync: false
            }
          },
          move: {
            enable: true,
            speed: 0.08,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "out" }
          }
        }
      });
    }

    if (document.getElementById("tsparticles-float")) {
      tsParticles.load("tsparticles-float", {
        ...commonOptions,
        particles: {
          number: {
            value: isMobile ? 8 : 12,
            density: { enable: true, area: 1000 }
          },
          color: { value: ["#f4cf83", "#fae4b4", "#df8db8", "#f2a7c8"] },
          shape: { type: "circle" },
          size: { value: { min: 2.2, max: 4.5 } },
          opacity: {
            value: { min: 0.18, max: 0.5 },
            animation: {
              enable: true,
              speed: 0.35,
              minimumValue: 0.12,
              sync: false
            }
          },
          move: {
            enable: true,
            speed: 0.35,
            direction: "top",
            random: true,
            straight: false,
            outModes: { default: "out" }
          }
        }
      });
    }
  };

  initNightSkyParticles();

  // --------------------------------------------------------------------------
  // 2. Page 2 Typewriter Helper (Typed.js)
  // --------------------------------------------------------------------------
  const page2Card = document.querySelector("#page-2 .content-card");
  const page2Actions = document.querySelector("#page-2 .card-actions");
  const messageBody = document.querySelector("#page-2 .message-body");
  const messageParagraphs = messageBody
    ? Array.from(messageBody.querySelectorAll("p"))
    : [];
  const messageTexts = messageParagraphs
    .map((p) => p.textContent.replace(/\s+/g, " ").trim())
    .filter((text) => text.length > 0);
  let activeTyped = null;

  const stopMessageTyping = () => {
    if (activeTyped) {
      activeTyped.destroy();
      activeTyped = null;
    }
  };

  const showPage2NextButton = (immediate = false) => {
    if (!page2Actions) {
      return;
    }
    page2Actions.style.visibility = "visible";
    page2Actions.style.pointerEvents = "auto";
    if (immediate || prefersReducedMotion || !hasGsap) {
      page2Actions.style.opacity = "1";
      if (hasGsap) {
        gsap.set(page2Actions, { clearProps: "transform" });
      }
      return;
    }
    gsap.to(page2Actions, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power2.out",
      clearProps: "transform"
    });
  };

  const hidePage2NextButton = () => {
    if (!page2Actions) {
      return;
    }
    if (prefersReducedMotion || !hasTyped) {
      showPage2NextButton(true);
      return;
    }
    page2Actions.style.visibility = "hidden";
    page2Actions.style.opacity = "0";
    page2Actions.style.pointerEvents = "none";
    if (hasGsap) {
      gsap.set(page2Actions, { y: 10 });
    }
  };

  const reserveAndClearMessageForTyping = () => {
    stopMessageTyping();
    if (prefersReducedMotion || !hasTyped || messageParagraphs.length === 0) {
      showPage2NextButton(true);
      return;
    }

    // Restore full text briefly while #page-2 is invisible to measure exact card & body heights
    messageParagraphs.forEach((p, idx) => {
      if (messageTexts[idx]) {
        p.textContent = messageTexts[idx];
      }
    });

    if (messageBody) {
      messageBody.style.minHeight = "";
      const bodyHeight = Math.ceil(messageBody.getBoundingClientRect().height);
      if (bodyHeight > 0) {
        messageBody.style.minHeight = `${bodyHeight}px`;
      }
    }

    if (page2Card) {
      page2Card.style.minHeight = "";
      const cardHeight = Math.ceil(page2Card.getBoundingClientRect().height);
      if (cardHeight > 0) {
        page2Card.style.minHeight = `${cardHeight}px`;
      }
    }

    messageParagraphs.forEach((p) => {
      p.textContent = "";
    });
    hidePage2NextButton();
  };

  const startMessageTyping = () => {
    stopMessageTyping();
    if (prefersReducedMotion || !hasTyped || messageTexts.length === 0) {
      messageParagraphs.forEach((p, idx) => {
        if (messageTexts[idx]) {
          p.textContent = messageTexts[idx];
        }
      });
      showPage2NextButton(true);
      return;
    }

    const typeAt = (index) => {
      if (index >= messageTexts.length || !messageParagraphs[index]) {
        showPage2NextButton(false);
        return;
      }

      const paragraph = messageParagraphs[index];
      paragraph.textContent = "";
      const target = document.createElement("span");
      paragraph.appendChild(target);

      activeTyped = new Typed(target, {
        strings: [messageTexts[index]],
        typeSpeed: 24,
        showCursor: true,
        cursorChar: "|",
        onComplete: (self) => {
          if (self && self.cursor) {
            self.cursor.style.display = "none";
          }
          typeAt(index + 1);
        }
      });
    };

    typeAt(0);
  };

  // --------------------------------------------------------------------------
  // 3. Page 3 Photo Carousel (5 Placeholders, One at a Time)
  // --------------------------------------------------------------------------
  const slides = Array.from(document.querySelectorAll("#page-3 .photo-slide"));
  const prevBtn = document.getElementById("prev-photo");
  const nextBtn = document.getElementById("next-photo");
  const slideCounter = document.getElementById("slide-counter");
  let currentSlideIndex = 0;
  let isSliding = false;

  const setSlideImmediate = (index) => {
    if (slides.length === 0) {
      return;
    }
    currentSlideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentSlideIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    if (slideCounter) {
      slideCounter.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
    }
  };

  const goToSlide = (targetIndex) => {
    if (slides.length === 0 || isSliding) {
      return;
    }
    const nextIndex = (targetIndex + slides.length) % slides.length;
    if (nextIndex === currentSlideIndex) {
      return;
    }

    const currentSlide = slides[currentSlideIndex];
    const nextSlide = slides[nextIndex];

    if (prefersReducedMotion || !hasGsap) {
      setSlideImmediate(nextIndex);
      return;
    }

    isSliding = true;
    gsap.to(currentSlide, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        currentSlide.classList.remove("is-active");
        currentSlide.setAttribute("aria-hidden", "true");
        gsap.set(currentSlide, { clearProps: "opacity" });

        currentSlideIndex = nextIndex;
        nextSlide.classList.add("is-active");
        nextSlide.setAttribute("aria-hidden", "false");
        if (slideCounter) {
          slideCounter.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
        }

        gsap.fromTo(
          nextSlide,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.28,
            ease: "power2.out",
            clearProps: "opacity",
            onComplete: () => {
              isSliding = false;
            }
          }
        );
      }
    });
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSlide(currentSlideIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSlide(currentSlideIndex + 1));
  }

  // --------------------------------------------------------------------------
  // 4. Multi-Screen Page Navigation (GSAP Fade/Slide + Staggered Elements)
  // --------------------------------------------------------------------------
  const screens = Array.from(document.querySelectorAll(".screen"));
  let currentPageNumber = 1;
  let isTransitioning = false;

  const getScreenByPage = (pageNum) =>
    screens.find((screen) => Number(screen.dataset.page) === pageNum);

  const getPageElements = (pageNum) => {
    const selectorsByPage = {
      1: [
        "#page-1 .eyebrow",
        "#page-1 #hero-heading",
        "#page-1 .hero-wish",
        "#page-1 .card-actions"
      ],
      2: [
        "#page-2 .section-label",
        "#page-2 #message-heading",
        "#page-2 .message-body"
      ],
      3: [
        "#page-3 .section-label",
        "#page-3 #gallery-heading",
        "#page-3 .carousel",
        "#page-3 .card-actions"
      ],
      4: [
        "#page-4 .section-label",
        "#page-4 #final-heading",
        "#page-4 .final-body",
        "#page-4 .signature",
        "#page-4 .card-actions"
      ]
    };

    return (selectorsByPage[pageNum] || [])
      .map((selector) => document.querySelector(selector))
      .filter(Boolean);
  };

  const navigateToPage = (targetPageNumber) => {
    if (isTransitioning || targetPageNumber === currentPageNumber) {
      return;
    }

    const currentScreen = getScreenByPage(currentPageNumber);
    const nextScreen = getScreenByPage(targetPageNumber);
    if (!currentScreen || !nextScreen) {
      return;
    }

    const prepareBeforeSwap = () => {
      if (currentPageNumber === 2) {
        stopMessageTyping();
      }
      if (targetPageNumber === 1) {
        setSlideImmediate(0);
      }
    };

    if (prefersReducedMotion || !hasGsap) {
      prepareBeforeSwap();
      currentScreen.classList.remove("is-active");
      currentScreen.setAttribute("aria-hidden", "true");
      nextScreen.classList.add("is-active");
      nextScreen.setAttribute("aria-hidden", "false");
      currentPageNumber = targetPageNumber;
      if (targetPageNumber === 2) {
        reserveAndClearMessageForTyping();
        startMessageTyping();
      }
      return;
    }

    isTransitioning = true;

    // Fade out and slide up current page slightly (0.3s)
    gsap.to(currentScreen, {
      opacity: 0,
      y: -16,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        prepareBeforeSwap();
        currentScreen.classList.remove("is-active");
        currentScreen.setAttribute("aria-hidden", "true");
        gsap.set(currentScreen, { clearProps: "transform,opacity" });

        nextScreen.classList.add("is-active");
        nextScreen.setAttribute("aria-hidden", "false");
        currentPageNumber = targetPageNumber;

        if (targetPageNumber === 2) {
          reserveAndClearMessageForTyping();
        }

        const childElements = getPageElements(targetPageNumber);
        gsap.set(childElements, { opacity: 0, y: 16 });

        // Fade in and slide up next page (0.4s), then stagger heading, text & button
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set([nextScreen, ...childElements], { clearProps: "transform,opacity" });
            isTransitioning = false;
          }
        });

        tl.fromTo(
          nextScreen,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
        ).to(
          childElements,
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.1,
            ease: "power2.out",
            onStart: () => {
              if (targetPageNumber === 2) {
                startMessageTyping();
              }
            }
          },
          "-=0.22"
        );
      }
    });
  };

  document.querySelectorAll(".nav-btn[data-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = Number(button.dataset.next);
      if (!Number.isNaN(target)) {
        navigateToPage(target);
      }
    });
  });

  // Allow Left/Right arrow keys when viewing the Photo Gallery (Page 3)
  document.addEventListener("keydown", (event) => {
    if (currentPageNumber !== 3) {
      return;
    }
    if (event.key === "ArrowLeft") {
      goToSlide(currentSlideIndex - 1);
    } else if (event.key === "ArrowRight") {
      goToSlide(currentSlideIndex + 1);
    }
  });

  // Initial Page 1 Hero Entrance (staggered heading, wish & button)
  if (!prefersReducedMotion && hasGsap) {
    gsap.from(getPageElements(1), {
      opacity: 0,
      y: 18,
      duration: 0.5,
      stagger: 0.12,
      ease: "power2.out",
      clearProps: "transform,opacity"
    });
  }
});
