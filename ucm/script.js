/**
 * Universal Context Manager
 * Clean, lightweight script for navigation, tabs, and clipboard
 */

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("#site-nav");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Scope Tabs
  const scopeData = {
    global: {
      badge: "Applies Everywhere",
      title: "Personal Operating Guardrails",
      desc: "Stable engineering preferences, safety rules, and coding standards that apply across all repositories you work on.",
      scope: "Global",
      lifecycle: "Permanent",
      file: "global-rules.md",
      code: `# Operator Rules
- Lead with the direct outcome before implementation steps.
- Never persist credentials, tokens, or sensitive secrets.
- Keep destructive terminal actions explicit with manual confirmation.
- Prefer idiomatic modern standard library patterns.`,
    },
    project: {
      badge: "Repository Specific",
      title: "Architecture & Workflow Standards",
      desc: "Build commands, directory layouts, architecture conventions, and decisions that belong to one repository.",
      scope: "Project",
      lifecycle: "Active Repo",
      file: "AGENTS.md",
      code: `# Project Conventions
- Language: Rust 2024 edition with async-std runtime.
- Database: Embedded SQLite in WAL mode with rusqlite.
- Code style: cargo clippy --all-targets -- -D warnings
- All IPC socket handlers must enforce 0600 file permissions.`,
    },
    task: {
      badge: "Current Session",
      title: "Active Sprint & Handoff State",
      desc: "Short-lived implementation constraints, handoffs, and working notes for an active issue or run.",
      scope: "Task",
      lifecycle: "Ephemeral",
      file: "task-handoff.md",
      code: `# Task: Refactor Context Ingestion
- Goal: Implement zero-copy buffer parsing for daemon socket streams.
- Constraint: Maintain backward compatibility with contextctl v0.1.
- Status: Phase 1 benchmarks complete; Phase 2 parser migration pending.`,
    },
  };

  const scopeTabs = document.querySelectorAll("[data-scope]");
  const badgeEl = document.querySelector("[data-scope-badge]");
  const titleEl = document.querySelector("[data-scope-title]");
  const descEl = document.querySelector("[data-scope-desc]");
  const metaScopeEl = document.querySelector("[data-scope-meta-scope]");
  const metaLifeEl = document.querySelector("[data-scope-meta-life]");
  const fileEl = document.querySelector("[data-scope-file]");
  const codeEl = document.querySelector("[data-scope-code]");

  scopeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-scope");
      const item = key ? scopeData[key] : null;
      if (!item) return;

      scopeTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (metaScopeEl) metaScopeEl.textContent = item.scope;
      if (metaLifeEl) metaLifeEl.textContent = item.lifecycle;
      if (fileEl) fileEl.textContent = item.file;
      if (codeEl) codeEl.textContent = item.code;
    });
  });

  // Copy Terminal Commands
  const copyBtn = document.querySelector("[data-copy-terminal]");
  const copyLabel = document.querySelector("[data-copy-label]");
  const snippet = document.querySelector("#install-snippet");
  const feedback = document.querySelector("#install-feedback");

  if (copyBtn && snippet) {
    copyBtn.addEventListener("click", async () => {
      const text = snippet.innerText.trim();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }

        if (copyLabel) copyLabel.textContent = "Copied";
        if (feedback) feedback.textContent = "Copied to clipboard.";

        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = "Copy";
          if (feedback) feedback.textContent = "";
        }, 2200);
      } catch (e) {
        if (feedback) feedback.textContent = "Select commands to copy.";
      }
    });
  }

  // Update Year
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
