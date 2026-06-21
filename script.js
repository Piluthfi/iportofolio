const printButton = document.querySelector("[data-print]");

if (printButton) {
  printButton.addEventListener("click", async () => {
    document.querySelectorAll(".reveal-up").forEach((section) => {
      section.classList.add("is-visible");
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

const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".section-shell, .site-footer").forEach((section) => {
    section.classList.add("reveal-up");
    observer.observe(section);
  });
});
