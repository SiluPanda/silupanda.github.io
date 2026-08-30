/**
 * Universal Context Manager (UCM) Landing Page Script
 * Lightweight, accessible, zero-dependency interactivity
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Header scroll blur effect
  const header = document.querySelector("[data-header]");
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile navigation toggle
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const siteNav = document.querySelector("[data-menu]");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((navLink) => {
      navLink.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Reusable Clipboard Helper
  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Fallback for non-https or older browsers
    const tempTextArea = document.createElement("textarea");
    tempTextArea.value = text;
    tempTextArea.style.position = "fixed";
    tempTextArea.style.left = "-9999px";
    document.body.appendChild(tempTextArea);
    tempTextArea.focus();
    tempTextArea.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(tempTextArea);
    }
  };

  // 4. Hero Quick Copy Command Button
  const quickCopyBtn = document.querySelector("[data-quick-copy]");
  if (quickCopyBtn) {
    quickCopyBtn.addEventListener("click", async () => {
      const command = quickCopyBtn.getAttribute("data-quick-copy");
      if (!command) return;
      try {
        await copyToClipboard(command);
        const originalHtml = quickCopyBtn.innerHTML;
        quickCopyBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
        setTimeout(() => {
          quickCopyBtn.innerHTML = originalHtml;
        }, 2000);
      } catch (err) {
        console.error("Failed to copy quick command:", err);
      }
    });
  }

  // 5. Terminal Install Script Copy Button
  const terminalCopyBtn = document.querySelector("[data-copy]");
  const copyFeedback = document.querySelector("#copy-feedback");
  const installCode = document.querySelector("#install-command");

  if (terminalCopyBtn && installCode) {
    terminalCopyBtn.addEventListener("click", async () => {
      const textToCopy = installCode.innerText.trim();
      try {
        await copyToClipboard(textToCopy);
        const copyTextSpan = terminalCopyBtn.querySelector("[data-copy-text]");
        if (copyTextSpan) copyTextSpan.textContent = "Copied!";
        if (copyFeedback) copyFeedback.textContent = "✓ Installation commands copied to clipboard.";

        setTimeout(() => {
          if (copyTextSpan) copyTextSpan.textContent = "Copy";
          if (copyFeedback) copyFeedback.textContent = "";
        }, 2500);
      } catch (err) {
        if (copyFeedback) copyFeedback.textContent = "Please select and copy commands manually.";
      }
    });
  }

  // 6. Interactive Scope Tabs Data
  const scopeData = {
    global: {
      index: "01 / 03",
      badge: "Applies Everywhere",
      label: "Global Context",
      title: "Personal Operating Guardrails",
      description: "Stable preferences, security rules, and engineering standards that follow you across all connected repositories.",
      filename: "global-rules.md",
      code: `# Operator Rules
- Lead with the direct outcome before implementation steps.
- Never persist credentials, tokens, or sensitive secrets.
- Keep destructive terminal actions explicit with manual confirmation.
- Prefer idiomatic modern standard library patterns.`,
      provenance: "Operator Manual Entry",
      lifecycle: "Permanent • Locked",
    },
    project: {
      index: "02 / 03",
      badge: "Repository Specific",
      label: "Project Context",
      title: "Architecture & Workflow Standards",
      description: "Build commands, directory layouts, architecture conventions, and decisions that belong to one repository.",
      filename: "AGENTS.md",
      code: `# Project Conventions
- Language: Rust 2024 edition with async-std runtime.
- Database: Embedded SQLite in WAL mode with rusqlite.
- Code style: cargo clippy --all-targets -- -D warnings
- All IPC socket handlers must enforce 0600 file permissions.`,
      provenance: "Scanned from Repo Setup Preview",
      lifecycle: "Repository Scoped • Active",
    },
    task: {
      index: "03 / 03",
      badge: "Current Session",
      label: "Task Context",
      title: "Active Sprint & Handoff State",
      description: "Short-lived implementation constraints, handoffs, and working notes for an active issue or run.",
      filename: "task-handoff.md",
      code: `# Task: Refactor Context Ingestion
- Goal: Implement zero-copy buffer parsing for daemon socket streams.
- Constraint: Maintain backward compatibility with contextctl v0.1.
- Status: Phase 1 benchmarks complete; Phase 2 parser migration pending.`,
      provenance: "Agent Session Proposed Handoff",
      lifecycle: "Ephemeral • Auto-expires in 7 days",
    },
  };

  const scopeTabs = document.querySelectorAll("[data-scope-tab]");
  const scopeIndexNode = document.querySelector("[data-scope-index]");
  const scopeBadgeNode = document.querySelector("[data-scope-badge]");
  const scopeLabelNode = document.querySelector("[data-scope-label]");
  const scopeTitleNode = document.querySelector("[data-scope-title]");
  const scopeDescNode = document.querySelector("[data-scope-description]");
  const scopeFileNode = document.querySelector("[data-scope-filename]");
  const scopeCodeNode = document.querySelector("[data-scope-code]");
  const scopeProvNode = document.querySelector("[data-scope-provenance]");
  const scopeLifeNode = document.querySelector("[data-scope-lifecycle]");

  scopeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const scopeKey = tab.getAttribute("data-scope-tab");
      const data = scopeKey ? scopeData[scopeKey] : null;
      if (!data) return;

      scopeTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      if (scopeIndexNode) scopeIndexNode.textContent = data.index;
      if (scopeBadgeNode) scopeBadgeNode.textContent = data.badge;
      if (scopeLabelNode) scopeLabelNode.textContent = data.label;
      if (scopeTitleNode) scopeTitleNode.textContent = data.title;
      if (scopeDescNode) scopeDescNode.textContent = data.description;
      if (scopeFileNode) scopeFileNode.textContent = data.filename;
      if (scopeCodeNode) scopeCodeNode.textContent = data.code;
      if (scopeProvNode) scopeProvNode.textContent = data.provenance;
      if (scopeLifeNode) scopeLifeNode.textContent = data.lifecycle;
    });
  });

  // 7. Auto-update Current Year
  const yearElement = document.querySelector("[data-year]");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
});
