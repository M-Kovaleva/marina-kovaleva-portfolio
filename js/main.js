// Copy the page address so the article can be shared
const copyButton = document.querySelector("[data-copy-link]");
const copyStatus = document.querySelector("[data-copy-status]");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyStatus.textContent = "Link copied";
    } catch {
      copyStatus.textContent =
        "Could not copy. Copy the address from the browser bar.";
    }
  });
}

// Fade blocks in when they scroll into view
const revealItems = document.querySelectorAll(
  ".project-card, .contact .container, .article__body",
);
const motionOK = window.matchMedia(
  "(prefers-reduced-motion: no-preference)",
).matches;

if (motionOK && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}