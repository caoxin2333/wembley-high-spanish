# Wembley High Spanish — AI Agent Handoff

Prepared **9 December 2026** as the canonical living handoff for AI coding
agents working on **Wembley High Spanish** (`caoxin2333/wembley-high-spanish`).
This document records current state, architecture, settled decisions, checks,
and release history so multiple agents can collaborate safely. Follow the user's
next instruction and `AGENTS.md`.

**Last maintained: 9 December 2026** — Completed **Priority 1: Full AQA 8692 & KS3 Content Bank Expansion** across Teacher Studio (`teacher.html`), Student Revision Hub (`student.html`), Portal (`index.html`), verb/vocab/KS3/GCSE/speaking/writing data banks, and `tools/smoke_checks.cjs` (**2,990 / 2,990** automated checks passing + headless Chrome desktop 1440px & phone 390px QA with 0 console errors, 0 horizontal overflow, and ≥44px mobile touch targets).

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
- **Previous live application revision:** `74fac50247263060527ecfc09c62f2e59481d9f2`
  (superseded by the 9 Dec 2026 Priority 1 content expansion release on `main`).
- **Automated CI:** `.github/workflows/checks.yml` runs on `push`,
  `pull_request`, and `workflow_dispatch` (Ubuntu + Node 24) and executes:
  1. `node --check js/app.js`
  2. `node --check js/student-app.js`
  3. `node tools/smoke_checks.cjs` (currently **2,990** assertions)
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
     teacher scripts, mark schemes, listening transcripts, classroom board).
   - `student.html` — Dedicated distraction-free **Student Revision Hub** (5
     interactive study tabs, device-saved XP/streak/mastery progress).
2. **Strict Teacher/Student boundary:**
   - `student.html` and `js/student-app.js` must **never** expose teacher
     examiner role-play scripts (`spTeacherReveal` / `teacherScript`) or
     worksheet mark-scheme sheets (`wsAnswerSheet` / `markScheme`). This
     invariant is asserted in `tools/smoke_checks.cjs`.
3. **Official WHTC visual identity:**
   - Royal Navy (`#032D5A`), Heritage Crimson (`#881730`), Academic Gold
     (`#CDAB56`), crisp white paper surfaces, serif/system-sans typography
     defined in `:root` of `css/styles.css`.
4. **Curriculum alignment:**
   - Aligned exclusively to **AQA GCSE Spanish (8692)** (2026+ reformed
     specification, 4 × 25% papers) and the **Wembley High Technology College
     2026–27 Spanish Curriculum Map** (Years 7–11).
   - KS3 Year 7 & Year 8 worksheet packs stay strictly tense-appropriate
     (Foundation tier only; never pull Higher GCSE subjunctive/150w tasks).
   - UK conventions throughout: `lang="en-GB"`, UK dates (`DD/MM/YYYY`), UK
     spelling (`programme`, `practise`, `colour`, etc.).
5. **Teacher workflow features:**
   - Worksheets support all 9 AQA skills (Reading, Listening with TTS audio +
     Teacher Transcript, En→Es, Es→En, Grammar, Photo 5-Sentences with embedded
     SVG, 50w, 90w, 150w), selectable 3/4/6 task counts, Shadow Paper B,
     Lock/Move/Swap/Flag/Pinpoint Follow-Up, optional Due Date (`DD/MM/YYYY`),
     SEND print adjustments (applied to student sheet only; mark scheme stays
     standard), Classroom Board view, Print/PDF, and native client-side `.docx`
     export (including Listening transcripts).
   - 16:9 Lesson Starters pull Q1 retrieval automatically from the previous half
     term in the curriculum map, support 3 lesson rotations and 3 ability
     levels (Bottom/Middle/Top), Screenshot/Fullscreen view, and `.docx` export.
6. **Desktop, classroom board, print, and mobile/touch parity:**
   - Maintain responsive rules (`@media (max-width: 960px)`,
     `@media (max-width: 720px)`, `@media (hover: none), (pointer: coarse)`) and
     `@media print` in `css/styles.css` whenever UI controls are added or edited.
   - Preserve global `[hidden] { display: none !important; }` at the top of
     `css/styles.css`, and keep narrow-screen layout stacking strictly inside
     `@media (max-width: 720px)` (separate from touch-target sizing).

---

## 4. Source map

| Path | Global / Role | Notes |
| --- | --- | --- |
| `index.html` | Portal entry point | Links to `teacher.html` and `student.html`; updated spec summary strip (1,240+ words, 75 verbs / 10 tenses, 18 speaking sets / 72 dictations, Years 7–11). |
| `teacher.html` | Teacher Studio markup | 6 studio tabs (`worksheets`, `starters`, `verbs`, `vocab`, `speaking`, `writing`), 9 AQA skill filters + task count selector, searchable vocab/tier/test-length controls, Speaking Set 1/2 switcher, Writing 50w/90w/150w selector. |
| `student.html` | Student Revision Hub markup | 5 study tabs (`flashcards`, `verbs`, `dictation`, `speaking`, `writing`), curriculum ribbon, XP/streak/mastery/dictation stats bar, Reset Progress button. |
| `css/styles.css` | Shared design system | WHTC colour tokens, portal/teacher/student layouts, worksheet `.ws-audio-bar` & `.ws-photo-embed`, 16:9 starter slide, 3D flashcards, SEND print styles, responsive & print media queries. |
| `js/curriculum-data.js` | `window.SPANISH_CURRICULUM` | 3 AQA 8692 themes, 9 topics, 6 year/pathway tracks (`y7`, `y8`, `y9`, `y10_std`, `y10_early`, `y11_higher`) with 5–6 half terms each. |
| `js/spanish-verbs.js` | `window.SPANISH_VERBS` | **10 AQA tenses** (including `present_cont` with irregular gerunds & `subjunctive`), **75 core verbs** across all 5 AQA anchor stem-change clusters, `-car/-gar/-zar` spelling changes, reflexives, and all irregular future/conditional/imperative stems (`soler` marked defective). |
| `js/audio-utils.js` | `window.SPANISH_AUDIO` | Web Speech API (`window.speechSynthesis`) Spanish TTS helpers, Paper 1B accent-aware dictation scorer (`scoreDictation`), and phonics/SSC highlighter (`highlightPhonics`). |
| `js/docx-export.js` | `window.SPANISH_DOCX` | Pure-JS OOXML `.docx` ZIP generator (no external library); supports portrait/landscape and UTF-8 Spanish characters. |
| `js/vocab-bank.js` | `window.SPANISH_VOCAB_BANK` | **1,240 unique verified AQA 8692 lexical items** (968 Foundation + 272 Higher, 0 duplicates) across all 9 topics + `general` high-frequency core, **56 exam traps** (`falseFriends`: 20, `littleWords`: 20, `synonyms`: 16), and `searchVocab()`. |
| `js/gcse-tasks-extra.js` | `window.SPANISH_GCSE_EXTRA` | Extended GCSE AQA tasks (all with `shadowB`): 9 Paper 1A Listening tasks (with `audioScript`), 5 Paper 4 F Q1 Photo (5 Sentences), 3 F Q2 50w, 4 Grammar, 4 Translations (Es→En & En→Es), 2 H Q3 150w, 1 Overlap 90w. |
| `js/ks3-bank.js` | `window.SPANISH_KS3_BANK` | **13 KS3 tense-strict Foundation tasks** covering every Year 7 (HT1–HT6) and Year 8 (HT1–HT6, including *Coco* / *Día de los Muertos* film project), all with matched Shadow Paper B. |
| `js/content-bank.js` | `window.SPANISH_BANK` | Merges base GCSE + `SPANISH_GCSE_EXTRA` + `SPANISH_KS3_BANK` (**58 worksheet tasks / 116 A+B variants**), wires `SPANISH_VOCAB_BANK`, and provides **30 starter Error Spots** and **18 Grade 4→9 Upgrades**. |
| `js/speaking-writing-bank.js` | `window.SPANISH_STUDIOS` | Inline Photo SVGs for all 9 topics, **18 Speaking Sets** (`SPEAKING_CARDS` Set 1 Core + `SPEAKING_CARDS_SET2` Higher/Alt across all 9 topics), **72 Dictations** (8/topic: 4 Foundation + 4 Higher), 9 Conti Sentence Builders, and 9 Writing Models with **50w / 90w / 150w prompts** + Grade 5 & Grade 9 models. |
| `js/app.js` | Teacher Studio controller | Drives all 6 teacher studios, KS3/GCSE tier-aware worksheet generation, Listening audio + transcript rendering/DOCX export, Photo SVG embeds, searchable 1,240+ vocab bank & 10/15/20-word printable tests, Set 1/2 Speaking switcher, 50w/90w/150w Writing checker. |
| `js/student-app.js` | Student Hub controller | Drives all 5 student modes (searchable 1,240+ flashcards & quiz with "Still Learning Only", 75-verb pool selector, tier-filtered 72 dictations, Set 1/2 student-safe speaking simulator, 50w/90w/150w writing coach) and `localStorage` persistence (`whtc_spanish_student_progress_v1`). |
| `tools/smoke_checks.cjs` | Automated Node check suite | Runs all data modules in Node `vm` + checks HTML/JS separation invariants (**2,990 checks**). |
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
for f in js/*.js; do node --check "$f" || exit 1; done
node tools/smoke_checks.cjs
```

What `tools/smoke_checks.cjs` currently verifies (**2,990 checks**):
1. Curriculum integrity (3 AQA themes, 9 topics, 6 year tracks, valid half-term
   topic IDs and tense keys).
2. Verb conjugation accuracy across 37 test cases spanning 75 verbs and 10
   tenses (including Present Continuous irregular gerunds, all 5 AQA anchor
   stem-change clusters, `-car/-gar/-zar`, reflexives, irregular `tú`
   imperatives, subjunctive, compound tenses).
3. Full 1,240+ unique AQA 8692 vocabulary validation (zero duplicates globally,
   valid tier/fields, `searchVocab()` filtering, 56 exam traps).
4. Full 9-topic coverage across vocab packs (≥70/topic), photo SVGs, Speaking
   Set 1 & Set 2 (18 complete sets), 72 dictations (4 F + 4 H per topic),
   sentence builders, 50w/90w/150w prompts & Grade 5/9 models, Paper 1A
   Listening tasks with `audioScript`, 30 Error Spots, and 18 Grade Upgrades.
5. Full 12 KS3 half-term coverage (Y7 HT1–6 & Y8 HT1–6, strictly Foundation).
6. All 58 worksheet questions have valid Shadow Paper B variants (and all
   Listening tasks have Shadow B `audioScript`).
7. Dictation scorer (exact match + accent-only slip detection), phonics
   highlighter, DOCX ZIP validity, and strict Teacher/Student isolation in both
   HTML and JS.

**Real-browser verification:**
- Headless Chrome QA checks `index.html`, `teacher.html`, and `student.html` at
  both 1440×900 desktop and 390×844 mobile viewports for zero console/JS errors,
  zero horizontal overflow, ≥44px phone touch targets, and interactive feature
  flows.

---

## 7. Known limitations, traps & backlog candidates

1. **`tools/build_preview.py` is stale:** Written in commit `90a4006` before the
   Teacher/Student split (`74fac50`), it reads `index.html` and inlines CSS/JS.
   Update it if standalone single-file bundling is needed again.
2. **TTS audio quality relies on browser voices:** Paper 1A Listening and Paper
   1B Dictation currently use `window.speechSynthesis` (works offline/free, no
   backend). Upgrading to pre-recorded authentic Spanish MP3/Opus audio packs or
   neural TTS assets is a strong next priority (Priority 2).
3. **Class Progress & Teacher Homework Sharing:** Student progress is currently
   stored in `localStorage` on one device (no teacher assignment links or
   school-wide progress dashboard yet — Priority 3).
4. **GitHub Pages root publishing:** Because Pages publishes `/` directly from
   `main`, any new top-level scratch/artifact files committed to `main` become
   public. Keep temporary files ignored (`/dist/` is in `.gitignore`) and avoid
   committing scratch assets.

---

## 8. Maintenance log

### 2026-12-09 — Priority 1: Expand Content Bank to Full AQA 8692 & KS3 Depth
- **What changed:**
  - Expanded verb engine (`js/spanish-verbs.js`) from 32 → **75 AQA 8692 verbs**
    and 9 → **10 tenses** (added Present Continuous with irregular gerunds, all
    5 AQA anchor clusters, `-car/-gar/-zar`, reflexives, irregular `tú`
    imperatives, and defective `soler` guard).
  - Created standalone tiered vocabulary & trap bank (`js/vocab-bank.js`) with
    **1,240 unique verified AQA 8692 items** (968 Foundation + 272 Higher, 0
    duplicates) + **56 Exam Traps** + `searchVocab()`.
  - Created KS3 tense-strict bank (`js/ks3-bank.js`, 13 tasks covering all 12
    Year 7 & Year 8 half terms including Y8 HT6 *Coco* / *Día de los Muertos*)
    and extended GCSE task bank (`js/gcse-tasks-extra.js`: Paper 1A Listening
    with `audioScript` across all 9 topics, F Q1 Photo 5-Sentences, F Q2 50w,
    Grammar, Es→En & En→Es Translations, Overlap 90w, H Q3 150w) — bringing
    worksheets to **58 tasks (116 A+B variants)**, **30 starter Error Spots**,
    and **18 Grade 4→9 Upgrades**.
  - Doubled Speaking & Dictation (`js/speaking-writing-bank.js`) to **18 full
    Speaking Sets** (`SPEAKING_CARDS` + `SPEAKING_CARDS_SET2`), **72 Dictations**
    (4 F + 4 H per topic), and added **50w & 150w prompts** alongside 90w across
    all 9 topics.
  - Wired all new features into `teacher.html`, `js/app.js`, `student.html`,
    `js/student-app.js`, `index.html`, and `css/styles.css` (KS3/tier-aware
    worksheet engine, Listening audio playback + Teacher Transcripts in Mark
    Scheme & Word `.docx`, embedded Photo SVGs, searchable 1,240+ vocab bank,
    10/15/20-word printable tests, Set 1/2 Speaking switcher, 50w/90w/150w Writing
    planner, and Student "Still Learning Only" + 75-verb pool selector).
- **Files:** `js/spanish-verbs.js`, `js/vocab-bank.js`, `js/gcse-tasks-extra.js`,
  `js/ks3-bank.js`, `js/content-bank.js`, `js/speaking-writing-bank.js`,
  `js/app.js`, `js/student-app.js`, `teacher.html`, `student.html`,
  `index.html`, `css/styles.css`, `tools/smoke_checks.cjs`,
  `AI-AGENT-HANDOFF.md`.
- **Verification performed:**
  - Automated Node checks: `node --check` on all 12 `js/*.js` files +
    `node tools/smoke_checks.cjs` → **PASS: 2,990 automated Wembley High Spanish
    checks passed.**
  - Real-browser QA (headless Chrome 1440×900 desktop & 390×844 phone on
    `index.html`, `teacher.html`, `student.html`): 0 JS/console errors, 0
    horizontal overflow, ≥44px mobile touch targets, verified Listening audio
    buttons, KS3 Y7 zero-Higher-task isolation, 1,240-word search, Set 2
    Speaking, 72 Dictations, and 150w Writing Coach + visual screenshot review.
- **Deployment status:** Committed on `main` and pushed to GitHub Pages (CI &
  live URL verification run immediately after push).

### 2026-12-09 — Initialised living agent handoff and project instructions (docs-only, `ba8c7e5`)
- **What changed:** Added `AGENTS.md` and `AI-AGENT-HANDOFF.md` at repository
  root, and linked them from `README.md`, establishing the same living-handoff
  workflow used on `yunfeimaths-site` so multiple agents can collaborate on
  Wembley High Spanish.
- **Files:** `AGENTS.md`, `AI-AGENT-HANDOFF.md`, `README.md`.
- **Application revision:** Unchanged at `74fac50247263060527ecfc09c62f2e59481d9f2`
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
