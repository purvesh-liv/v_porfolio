const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const glow = document.querySelector(".cursor-glow");
  window.addEventListener("pointermove", (event) => {
    gsap.to(glow, {
      x: event.clientX,
      y: event.clientY,
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
    });
  });

  const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
  intro
    .from(".site-header", { y: -28, opacity: 0, duration: 0.8 })
    .from(".hero-title span", { yPercent: 112, duration: 1.15, stagger: 0.11 }, "-=0.35")
    .from(".reveal-text", { y: 28, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.75")
    .from(".hero-panel", { scale: 0.92, opacity: 0, duration: 1 }, "-=0.75")
    .from(".mini-chart i", { height: 0, duration: 0.9, stagger: 0.08 }, "-=0.45");

  gsap.to(".data-orbit", {
    rotate: 360,
    duration: 32,
    ease: "none",
    repeat: -1,
  });

  gsap.to(".profile-card", {
    y: -34,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.utils.toArray(".metric").forEach((card) => {
    gsap.from(card, {
      y: 42,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: card,
        start: "top 86%",
      },
    });
  });

  gsap.utils.toArray("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    const value = { amount: 0 };
    gsap.to(value, {
      amount: target,
      duration: 1.35,
      ease: "power2.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 88%",
        once: true,
      },
      onUpdate: () => {
        counter.textContent = Number.isInteger(target)
          ? Math.round(value.amount).toLocaleString()
          : value.amount.toFixed(1);
      },
    });
  });

  gsap.utils.toArray(".project-card").forEach((card) => {
    gsap.from(card, {
      x: 68,
      opacity: 0,
      rotateX: 8,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 82%",
      },
    });

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(card, {
        rotateY: x / 36,
        rotateX: -y / 42,
        y: -4,
        duration: 0.35,
        ease: "power2.out",
      });
    });

    card.addEventListener("pointerleave", () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.55)",
      });
    });
  });

  gsap.from(".skill-grid span", {
    y: 30,
    opacity: 0,
    scale: 0.94,
    duration: 0.65,
    stagger: 0.045,
    scrollTrigger: {
      trigger: ".skill-grid",
      start: "top 82%",
    },
  });

  gsap.from(".education-card, .contact-section > *", {
    y: 36,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".education-section",
      start: "top 80%",
    },
  });
}
