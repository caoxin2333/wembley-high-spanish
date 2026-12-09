# Project instructions — Wembley High Spanish

## Keep the handoff current

The user explicitly requested that the handoff be kept live and updated on every
edit so multiple AI agents can collaborate smoothly on this repository. The
canonical living document is:

`AI-AGENT-HANDOFF.md` in this repository root.

Read it before working. Keep this filename stable so links and subsequent agents
always find the same document.

For every material project change, update `AI-AGENT-HANDOFF.md` as part of the
same task, before the final response. This includes changes to application
behaviour, curriculum/content banks, verb conjugation or scoring logic, layout,
storage, print/DOCX export, build/deployment, CI/testing procedures, or project
instructions.

- Revise the affected current-state sections; do not merely append a log note
  while leaving contradictory facts elsewhere.
- Update the **Last maintained** date at the top and add a concise dated entry
  under the maintenance log: what changed, relevant files, verification actually
  performed, deployment status, and any remaining limitations.
- Preserve settled user decisions and useful historical context. Clearly mark
  any decision or behaviour superseded by a later user request.
- Distinguish local edits, commits, pushes, CI runs, and verified live
  deployments. Record application release revisions separately from
  documentation-only revisions; do not describe an unverified deployment as live.
- Record checks actually run. Keep historical results dated, and distinguish
  automated VM/Node checks from real-browser verification.
- **Never** add credentials, session tokens, private keys, or personal/student
  data. This repository is **public** and published directly by GitHub Pages
  from `main` (`/`).

Read-only questions with no material project change do not require a log entry.

## Repository, branching, and live deployment

- Repository: `https://github.com/caoxin2333/wembley-high-spanish` (separate
  from `caoxin2333/yunfeimaths-site`; never mix files or commits between them).
- Hosting: GitHub Pages serves the repository root (`/`) directly from `main` at
  `https://caoxin2333.github.io/wembley-high-spanish/`.
- Prefer creating a feature branch and opening a pull request for changes, and
  ensure the GitHub Actions `Checks` workflow is green before merging to `main`,
  unless the user explicitly asks to push directly to `main`.

## Required checks and UI invariants

- Before committing or pushing, run:
  ```sh
  node --check js/app.js
  node --check js/student-app.js
  node tools/smoke_checks.cjs
  ```
- **Preserve the Teacher/Student boundary:** `student.html` and
  `js/student-app.js` must never expose teacher examiner scripts
  (`spTeacherReveal`) or mark-scheme answer sheets (`wsAnswerSheet`).
- **Always update mobile/touch styles alongside desktop:** whenever you add or
  modify UI controls, layouts, banners, or modals, update and verify the
  responsive rules (`@media (max-width: 960px)`, `@media (max-width: 720px)`,
  and `@media (hover: none), (pointer: coarse)`) and `@media print` rules in
  `css/styles.css` so touch targets stay usable, nothing overlaps text, and
  print/PDF layouts remain clean.
