# Wembley High Spanish — AI Agent Handoff

Prepared **9 December 2026** as the canonical living handoff for AI coding
agents working on **Wembley High Spanish** (`caoxin2333/wembley-high-spanish`).
This document records current state, architecture, settled decisions, checks,
and release history so multiple agents can collaborate safely. Follow the user's
next instruction and `AGENTS.md`.

**Last maintained: 9 December 2026** — Initialised the canonical living handoff
(`AI-AGENT-HANDOFF.md`) and `AGENTS.md` at the user's request so other agents
can collaborate on the Spanish site. Application revision remains
**`74fac50247263060527ecfc09c62f2e59481d9f2`** (`74fac50` on `main`, live on
GitHub Pages; GitHub Actions `Checks` run `48064771177` and
`pages-build-deployment` run `48064769568` both succeeded on 8 Dec 2026; local
syntax checks and `node tools/smoke_checks.cjs` passed **349/349** on
9 Dec 2026).

---

## 1. Current status

- **Repository:** `https://github.com/caoxin2333/wembley-high-spanish` (public
  GitHub repository, completely separate from `caoxin2333/yunfeimaths-site`).
- **Default & only branch:** `main`.
- **Live URL:** `https://caoxin2333.github.io/wembley-high-spanish/`
  - GitHub Pages configuration: `build_type: legacy`, `source: main /`,
    `https_enforced: true`, `public: true`.
  - Direct entry URLs:
    - Portal: `https://caoxin2333.github.io/wembley-high-spanish/` (`index.html`)
    - Teacher Studio: `https://caoxin2333.github.io/wembley-high-spanish/teacher.html`
    - Student Revision Hub: `https://caoxin2333.github.io/wembley-high-spanish/student.html`
- **Current application revision:** `74fac50247263060527ecfc09c62f2e59481d9f2`
  (*Redesign WHTC UI and split into dedicated Teacher Studio and Student
  Revision Hub*, 8 Dec 2026 12:56 UTC).
- **Automated CI:** `.github/workflows/checks.yml` runs on `push`,
  `pull_request`, and `workflow_dispatch` (Ubuntu + Node 24) and executes:
  1. `node --check js/app.js`
  2. `node --check js/student-app.js`
  3. `node tools/smoke_checks.cjs` (currently **349** assertions)
- **External runtime dependencies:** None. Pure static HTML/CSS/vanilla JS with
  no bundler, no npm runtime packages, and no external CDN assets (works offline
  or behind strict school firewalls).

---

## 2. Workspace and deployment: read this before editing

- **Zero-build static site:** GitHub Pages serves the repository root (`/`) on
  `main` directly. Any file committed to `main` is publicly accessible.
- **Public repository hygiene:** Never commit secrets, API keys, tokens,
  personal emails/passwords, or student PII.
- **Keep separate from Yunfei Maths:** If another workspace contains
  `caoxin2333/yunfeimaths-site`, do not copy files between repos or mix handoff
  logs. Each repo maintains its own `AGENTS.md` and handoff document.
- **Branching & PRs:** Create a feature branch and open a PR for changes unless
  the user explicitly asks to push directly to `main`. Wait for GitHub Actions
  `Checks` to pass before merging to `main`.
- **Documentation-only commits:** Updating `AI-AGENT-HANDOFF.md`, `AGENTS.md`,
  or `README.md` does not change application code, though pushing them to
  `main` will automatically trigger GitHub Actions `Checks` and a GitHub Pages
  redeploy. Keep application revision SHAs distinct from documentation-only
  commits in the log below.

---

## 3. Settled user decisions & invariants to preserve

1. **Three-page split architecture:**
   - `index.html` — Portal landing page choosing between staff and student
     platforms.
   - `teacher.html` — Full **Teacher Studio** (6 modules, print/PDF/Word export,
     teacher scripts, mark schemes, classroom board).
   - `student.html` — Dedicated distraction-free **Student Revision Hub** (5
     interactive study tabs, device-saved XP/streak/mastery progress).
2. **Strict Teacher/Student boundary:**
   - `student.html` and `js/student-app.js` must **never** expose teacher
     examiner role-play scripts (`spTeacherReveal`) or worksheet mark-scheme
     sheets (`wsAnswerSheet`). This invariant is asserted in
     `tools/smoke_checks.cjs`.
3. **Official WHTC visual identity:**
   - Royal Navy (`#032D5A`), Heritage Crimson (`#881730`), Academic Gold
     (`#CDAB56`), crisp white paper surfaces, serif/system-sans typography
     defined in `:root` of `css/styles.css`.
4. **Curriculum alignment:**
   - Aligned to **AQA GCSE Spanish (8692)** (2026+ reformed specification,
     4 × 25% papers) and the **Wembley High Technology College 2026–27 Spanish
     Curriculum Map** (Years 7–11).
   - UK conventions throughout: `lang="en-GB"`, UK dates (`DD/MM/YYYY`), UK
     spelling (`programme`, `practise`, `colour`, etc.).
5. **Teacher workflow features:**
   - Worksheets support Shadow Paper B, Lock/Move/Swap/Flag/Pinpoint Follow-Up,
     optional Due Date (`DD/MM/YYYY`), SEND print adjustments (applied to
     student sheet only; mark scheme stays standard), Classroom Board view,
     Print/PDF, and native client-side `.docx` export.
   - 16:9 Lesson Starters pull Q1 retrieval automatically from the previous half
     term in the curriculum map, support 3 lesson rotations and 3 ability
     levels (Bottom/Middle/Top), Screenshot/Fullscreen view, and `.docx` export.
6. **Desktop, classroom board, print, and mobile/touch parity:**
   - Maintain responsive rules (`@media (max-width: 960px)`,
     `@media (max-width: 720px)`, `@media (hover: none), (pointer: coarse)`) and
     `@media print` in `css/styles.css` whenever UI controls are added or edited.

---

## 4. Source map

| Path | Global / Role | Notes |
| --- | --- | --- |
| `index.html` | Portal entry point | Links to `teacher.html` and `student.html`; spec summary strip; no JS scripts. |
| `teacher.html` | Teacher Studio markup | 6 studio tabs (`worksheets`, `starters`, `verbs`, `vocab`, `speaking`, `writing`), curriculum ribbon, Print/PDF & Word export buttons. |
| `student.html` | Student Revision Hub markup | 5 study tabs (`flashcards`, `verbs`, `dictation`, `speaking`, `writing`), curriculum ribbon, XP/streak/mastery/dictation stats bar, Reset Progress button. |
| `css/styles.css` | Shared design system | WHTC colour tokens, portal/teacher/student layouts, 16:9 starter slide, 3D flashcards, SEND print styles, responsive & print media queries. |
| `js/curriculum-data.js` | `window.SPANISH_CURRICULUM` | 3 AQA 8692 themes, 9 topics, 6 year/pathway tracks (`y7`, `y8`, `y9`, `y10_std`, `y10_early`, `y11_higher`) with 5–6 half terms each. |
| `js/spanish-verbs.js` | `window.SPANISH_VERBS` | 9 GCSE tenses (`present`, `preterite`, `imperfect`, `perfect`, `near_future`, `future`, `conditional`, `imperative`, `subjunctive`), 32 core verbs, regular/irregular/reflexive conjugation engine. |
| `js/audio-utils.js` | `window.SPANISH_AUDIO` | Web Speech API (`window.speechSynthesis`) Spanish TTS helpers, Paper 1B accent-aware dictation scorer (`scoreDictation`), and phonics/SSC highlighter (`highlightPhonics`). |
| `js/docx-export.js` | `window.SPANISH_DOCX` | Pure-JS OOXML `.docx` ZIP generator (no external library); supports portrait/landscape and UTF-8 Spanish characters. |
| `js/content-bank.js` | `window.SPANISH_BANK` | 17 worksheet questions (all with `shadowB`), 9 topic vocab packs (8 items each), 32 exam traps (`falseFriends`: 12, `littleWords`: 12, `synonyms`: 8), 14 error spots, 9 grade upgrades. |
| `js/speaking-writing-bank.js` | `window.SPANISH_STUDIOS` | Per-topic data for all 9 topics: inline Photo SVGs, Speaking Cards (Read Aloud, 5-turn Role Play, Photo Card + PALMO Qs), 36 Dictations (4/topic), 9 Conti Sentence Builders, 9 Grade 5 & Grade 9 Writing Models. |
| `js/app.js` | Teacher Studio controller | Drives all 6 teacher studios, worksheet state/curation/undo/pinpoint/SEND/board, starter rotation, verb drills, vocab tests, speaking timer/reveal, writing checker & `.docx` export. |
| `js/student-app.js` | Student Hub controller | Drives all 5 student modes and `localStorage` persistence (`whtc_spanish_student_progress_v1`). |
| `tools/smoke_checks.cjs` | Automated Node check suite | Runs data modules in Node `vm` + checks HTML separation invariants (349 checks). |
| `tools/build_preview.py` | Legacy preview bundler | **Outdated (see Section 7):** still targets `index.html` from pre-split commit `90a4006`. |
| `.github/workflows/checks.yml` | GitHub Actions CI | Runs syntax checks + `tools/smoke_checks.cjs` on Node 24. |
| `AGENTS.md` | Agent operating rules | Mandatory handoff maintenance, checks, and UI invariants. |
| `AI-AGENT-HANDOFF.md` | This living handoff | Canonical collaboration state and dated maintenance log. |
| `README.md` | Public repo overview | Entry points, check commands, and pointer to `AGENTS.md` / handoff. |

---

## 5. Client-side storage & browser APIs

- **Student Hub persistence:** `localStorage` key
  `whtc_spanish_student_progress_v1` storing JSON:
  `{ xp: number, streak: number, mastered: string[], bestDict: number }`.
  Cleared via the `#stuResetProgressBtn` button in `student.html`.
- **Teacher Studio persistence:** In-memory session state in `js/app.js` (no
  backend or account system).
- **Audio / TTS:** Uses browser `window.speechSynthesis` in `js/audio-utils.js`
  with graceful fallback when unavailable. Voice quality depends on OS/browser
  Spanish (`es-ES` / `es-*`) voices.
- **Word export:** Client-side `Blob` download generated by `js/docx-export.js`
  using stored (uncompressed) ZIP entries containing valid WordprocessingML.

---

## 6. Verification & testing workflow

Run these locally before committing:

```sh
node --check js/app.js
node --check js/student-app.js
node tools/smoke_checks.cjs
```

What `tools/smoke_checks.cjs` currently verifies (**349 checks**):
1. Curriculum integrity (3 AQA themes, 9 topics, 6 year tracks, valid half-term
   topic IDs and tense keys).
2. Verb conjugation accuracy across 18 test cases (regular, irregular, stem
   changing, reflexive, subjunctive, imperative, compound tenses).
3. Full 9-topic coverage across vocab packs, photo SVGs, read aloud, 5-turn role
   play scripts, photo card conversation Qs, dictations, sentence builders,
   Grade 5/9 models, worksheet questions, and Shadow Paper B definitions.
4. Dictation scorer (exact match + accent-only slip detection) and Spanish
   phonics highlighter (`ñ`, `ll`, etc.).
5. DOCX ZIP validity (local file header `0x04034b50`, `word/document.xml`, UTF-8
   Spanish preservation).
6. Portal/Teacher/Student HTML entry-point wiring and Teacher/Student isolation.

**Testing limits (important):**
- Automated checks do **not** render the DOM or CSS in a real browser yet. For
  layout, responsive phone/touch, Classroom Board, Screenshot View, Print/PDF,
  and interactive UI changes, serve the repo locally (e.g.
  `python3 -m http.server`) and inspect `index.html`, `teacher.html`, and
  `student.html` in a real browser at desktop and mobile viewports.

---

## 7. Known limitations, traps & backlog candidates

1. **`tools/build_preview.py` is stale:** Written in commit `90a4006` before the
   Teacher/Student split (`74fac50`), it reads `index.html` and inlines CSS/JS.
   Because `index.html` is now the portal page with no JS scripts, the script
   only bundles the portal page, not `teacher.html` or `student.html`. Update it
   if standalone single-file bundling is needed again.
2. **Worksheet skill bank balance:** `SPANISH_BANK.WORKSHEET_QUESTIONS` has 17
   items total (`Reading`: 9, `Translation (En→Es)`: 4, `Grammar`: 2,
   `Translation (Es→En)`: 1, `Writing (90w)`: 1). Expanding Grammar, Es→En
   Translation, and Writing tasks across all 9 topics is a high-value next step.
3. **No browser E2E or DOM smoke test yet:** `js/app.js` and `js/student-app.js`
   are syntax-checked (`node --check`) in CI, but runtime DOM rendering is not
   exercised by `tools/smoke_checks.cjs`.
4. **GitHub Pages root publishing:** Because Pages publishes `/` directly from
   `main`, any new top-level scratch/artifact files committed to `main` become
   public. Keep temporary files ignored (`/dist/` is in `.gitignore`) and avoid
   committing scratch assets.

---

## 8. Maintenance log

### 2026-12-09 — Initialised living agent handoff and project instructions (docs-only)
- **What changed:** Added `AGENTS.md` and `AI-AGENT-HANDOFF.md` at repository
  root, and linked them from `README.md`, establishing the same living-handoff
  workflow used on `yunfeimaths-site` so multiple agents can collaborate on
  Wembley High Spanish.
- **Files:** `AGENTS.md`, `AI-AGENT-HANDOFF.md`, `README.md`.
- **Application revision:** Unchanged — remains `74fac50247263060527ecfc09c62f2e59481d9f2`
  (`74fac50`).
- **Verification performed:**
  - Ran `node --check js/app.js`, `node --check js/student-app.js`, and
    `node tools/smoke_checks.cjs` locally on 9 Dec 2026: **PASS: 349 automated
    Wembley High Spanish checks passed.**
  - Verified GitHub Actions history for `74fac50`: `Checks` (`48064771177`) and
    `pages-build-deployment` (`48064769568`) both `success`.
  - No real-browser visual check run (documentation-only change).
- **Deployment status:** Documentation-only commit (no application code changed;
  live application revision remains `74fac50`). Pushing to `main` automatically
  triggers GitHub Actions `Checks` and a GitHub Pages rebuild.

### 2026-12-08 — Redesign WHTC UI and split into Teacher Studio & Student Revision Hub (`74fac50`)
- **Commit:** `74fac50247263060527ecfc09c62f2e59481d9f2` on `main` (12:56 UTC).
- **What changed:** Redesigned UI in official WHTC colours (Navy/Crimson/Gold);
  converted `index.html` into a Portal landing page; moved Teacher Studio to
  `teacher.html`; created dedicated Student Revision Hub (`student.html` +
  `js/student-app.js`) with `localStorage` XP/streak/mastery tracking; updated
  `README.md`, `.github/workflows/checks.yml`, and `tools/smoke_checks.cjs` (+9
  checks verifying page wiring and Teacher/Student isolation).
- **CI & live status:** GitHub Actions `Checks` (`48064771177`) and
  `pages-build-deployment` (`48064769568`) succeeded; live on GitHub Pages.

### 2026-12-08 — Initial Wembley High Spanish Teacher Studio (`90a4006`)
- **Commit:** `90a4006ce2417fe2cf3a3e6b6ae9e8debe776035` on `main` (12:45 UTC).
- **What changed:** Initial implementation of the AQA GCSE (8692) & KS3 Teacher
  Studio, curriculum map data, 32-verb 9-tense conjugation engine, TTS/dictation
  scorer, pure-JS `.docx` exporter, content & speaking/writing banks, preview
  bundler, smoke checks, and GitHub Actions workflow.
- **CI & live status:** GitHub Actions `Checks` (`48062902031`) and
  `pages-build-deployment` (`48062936645`) succeeded.
