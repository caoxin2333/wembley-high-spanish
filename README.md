# Wembley High Spanish — Teacher Studio & Student Revision Hub

Separate **Teacher** and **Student** websites for **Wembley High Technology College**, styled in official WHTC colours (Royal Navy `#032D5A`, Heritage Crimson `#881730`, Academic Gold `#CDAB56`) and aligned to **AQA GCSE Spanish (8692)** and the **2026–27 Spanish Curriculum Map** (Years 7–11).

## Entry Points
- **`index.html`** — Portal landing page choosing between Teacher Studio and Student Revision Hub.
- **`teacher.html`** — **Teacher Studio**: Worksheets & Papers (Shadow Paper B, Lock/Move/Swap/Flag/Pinpoint, Due Date, SEND print, Classroom Board, editable `.docx` Word & Print/PDF), 16:9 4-Quadrant Lesson Starters + Screenshot View, Speaking Cards with hidden Examiner Scripts, Verb Grids, Vocab Tests, and Writing Models.
- **`student.html`** — **Student Revision Hub**: Distraction-free self-study space with device-saved XP/Streak/Mastery tracking, 3D Flip Flashcards & Exam-Trap Quizzes, Verb & Tense Sprint, Listening Dictation Trainer, Speaking Practice Simulator, and 90w/150w Writing Coach + Sentence Builder.

## Run Checks
```sh
node --check js/app.js
node --check js/student-app.js
node tools/smoke_checks.cjs
```

## For Maintainers & AI Agents
- Read [AGENTS.md](AGENTS.md) and the canonical living handoff [AI-AGENT-HANDOFF.md](AI-AGENT-HANDOFF.md) before editing.
- Update `AI-AGENT-HANDOFF.md` on every material project change so collaborating agents stay in sync.
