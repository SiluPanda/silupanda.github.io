const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const copyButton = document.querySelector("[data-copy]");
const copyStatus = document.querySelector("#copy-status");
const installCommand = document.querySelector("#install-command");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 28);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menu?.classList.toggle("is-open", !open);
});

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menu?.classList.remove("is-open");
  });
});

const copyText = async (value) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Copy command was unavailable");
  }
};

copyButton?.addEventListener("click", async () => {
  const value = installCommand?.textContent?.trim();
  if (!value) {
    return;
  }

  try {
    await copyText(value);
    copyButton.textContent = "Copied";
    copyStatus.textContent = "Installation commands copied to the clipboard.";
  } catch {
    copyStatus.textContent = "Select the commands and copy them manually.";
  }

  window.setTimeout(() => {
    copyButton.textContent = "Copy";
    copyStatus.textContent = "";
  }, 2600);
});

const scopeContent = {
  global: {
    index: "01 / 03",
    badge: "Applies everywhere",
    label: "Global context",
    title: "Personal operating guardrails",
    description:
      "Stable preferences and safety rules that should follow you across connected projects.",
    example: "- Lead with the outcome.",
  },
  project: {
    index: "02 / 03",
    badge: "Repository-specific",
    label: "Project context",
    title: "Architecture and workflow",
    description:
      "Build commands, conventions, boundaries, and decisions that belong to one repository.",
    example: "- Run make check before handoff.",
  },
  task: {
    index: "03 / 03",
    badge: "Temporary and focused",
    label: "Task context",
    title: "Handoff and constraints",
    description:
      "Short-lived implementation state for an issue, review, incident, or focused workstream.",
    example: "- Preserve the migration rollback path.",
  },
};

const scopeNodes = {
  index: document.querySelector("[data-scope-index]"),
  badge: document.querySelector("[data-scope-badge]"),
  label: document.querySelector("[data-scope-label]"),
  title: document.querySelector("[data-scope-title]"),
  description: document.querySelector("[data-scope-description]"),
  example: document.querySelector("[data-scope-example]"),
};

document.querySelectorAll("[data-scope-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.getAttribute("data-scope-tab");
    const content = key ? scopeContent[key] : null;
    if (!content) {
      return;
    }

    document.querySelectorAll("[data-scope-tab]").forEach((candidate) => {
      candidate.setAttribute("aria-selected", String(candidate === tab));
    });

    Object.entries(scopeNodes).forEach(([field, node]) => {
      if (node && content[field]) {
        node.textContent = content[field];
      }
    });
  });
});

document.querySelector("[data-year]").textContent = String(new Date().getFullYear());
