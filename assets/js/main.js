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