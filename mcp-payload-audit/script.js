"use strict";

// Progressive enhancement only: all documentation works without JavaScript.
if (navigator.clipboard && window.isSecureContext) {
  const status = document.getElementById("copy-status");
  document.querySelectorAll("button[data-copy]").forEach((button) => {
    const source = document.getElementById(button.dataset.copy);
    if (!source) return;
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(source.textContent);
        button.textContent = "Copied";
        status.textContent = "Commands copied to the clipboard.";
        window.setTimeout(() => { button.textContent = "Copy"; }, 2000);
      } catch {
        status.textContent = "Clipboard access was unavailable. Select and copy the code manually.";
      }
    });
  });
}
