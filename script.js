const printButton = document.querySelector("[data-print]");

if (printButton) {
  printButton.addEventListener("click", async () => {
    document.querySelectorAll(".reveal-up").forEach((section) => {
      section.classList.add("is-visible");
    });

    document
      .querySelectorAll(".portfolio-title, .hero h1, .hero-subtitle, .print-contact, .hero-intro, .recruiter-summary, .hero-metrics, .hero-actions")
      .forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "none";
        element.style.animation = "none";
      });

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    window.print();
  });
}

if (typeof lucide !== "undefined") {
  lucide.createIcons();
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");

    if (!id || id === "#") {
      return;
    }

    const target = document.querySelector(id);

    if (!target) {
      return;
    }

    event.preventDefault();

    if (id === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.pushState(null, "", id);
      return;
    }

    const heading = target.querySelector("h2") || target;
    const header = document.querySelector(".site-header");
    const offset = (header?.offsetHeight || 0) + 56;
    const top = heading.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth"
    });

    history.pushState(null, "", id);
  });
});

const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.01
};

const revealSection = (section) => {
  section.classList.add("reveal-up");

  if (!("IntersectionObserver" in window)) {
    section.classList.add("is-visible");
    return;
  }

  observer.observe(section);
};

const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions)
  : null;

document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(
    ".section-shell, .site-footer, .skill-card, .experience-card, .evidence-card, .proposal-proof"
  );

  revealElements.forEach(revealSection);

  const heroElements = document.querySelectorAll(
    ".portfolio-title, .hero h1, .hero-subtitle, .hero-intro, .recruiter-summary, .hero-metrics, .hero-actions"
  );

  heroElements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.animation = `slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`;
    el.style.animationDelay = `${index * 0.08}s`;
  });
});
