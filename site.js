const repo = "https://github.com/havocboxmedia/PEAKVR-Havoc";

const setLinks = (selector, suffix = "") => {
  document.querySelectorAll(selector).forEach((el) => {
    el.href = repo + suffix;
  });
};

setLinks("[data-github]");
setLinks("[data-download]", "/releases/tag/v1.0-peak3.1-preview2");
setLinks("[data-issues]", "/issues");

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.1 });

document.querySelectorAll(".feature-card, .install-panel, .support-card")
  .forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

