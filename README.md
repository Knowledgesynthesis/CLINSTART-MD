# ClinStart MD

**Know what to do first.** An interactive trainer for the first hour of acute care: how to recognize it, how to stabilize it, which test to order first, which test is most accurate, and which traps to avoid.

Live: https://clinstart-md.vercel.app

## What's inside

| Module | Content |
| --- | --- |
| **Learn** | 48 acute conditions across 13 specialties. Each has a bottom line, red flags, a stabilization checklist, a test ladder (first → most accurate → also order → traps), key numbers, Don't → Do pitfalls, disposition, evidence pearls and sources. Self-test mode blurs the answers so you recall them before revealing. |
| **Complaints** | 15 chief complaints, each mapped to its differential and sorted by acuity. |
| **Cases** | 17 branching simulations with a live monitor. Harmful orders change the vitals and sound an alarm. Every option is graded with the reason. |
| **Quiz** | 76 board-style questions: multiple choice plus "put the steps in order" drills. Modes: smart (missed → unseen → due), missed only, random. |
| **Flashcards** | 240 cards, five per condition, scheduled with spaced repetition (10 min → 1 → 3 → 7 → 16 → 35 days). Keyboard: Space, 1, 2, 3. |
| **Algorithms** | 9 interactive decision trees: chest pain, PE, stroke, syncope, hyperkalemia, hyponatremia, febrile infant, shock, altered mental status. |
| **Calculators** | 15 scores with live results and interpretation: HEART, CHA₂DS₂-VASc/VA, ADD-RS, Wells PE, PERC, age-adjusted D-dimer, CURB-65, Glasgow-Blatchford, shock index, anion gap (albumin-corrected, delta ratio), corrected Na, Canadian Syncope Risk Score, Wells DVT, MASCC, GCS. |
| **Progress** | Per-condition mastery (flashcards 50%, questions 30%, cases 20%), streak, and a focus list of weakest topics. Stored locally on your device. |

Search everything with <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> or <kbd>/</kbd>. The app works offline as an installable PWA, and has light and dark themes.

## Evidence base

Content follows current major guidelines, including:

- Surviving Sepsis Campaign 2026
- AHA/ACC acute PE 2026 (severity categories A–E)
- AHA/ASA acute ischemic stroke 2026
- ACC/AHA ACS 2025
- AHA/ACC high blood pressure 2025
- ESC heart failure
- GOLD 2026
- ADA hyperglycemic crises 2024
- AHA CPR/ECC 2025
- ATLS 11th edition
- WHO postpartum hemorrhage 2025
- WHO meningitis 2025
- AAP febrile infant 2021
- KDIGO AKI

Practice-changing updates are listed on the home page and in `src/data/updates.ts`. An example is andexanet alfa's US withdrawal in December 2025. Each condition cites its sources.

For learning. Check doses against local protocols.

## Development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck + production build
npm run lint         # eslint, zero warnings allowed
npm test             # unit tests: data integrity, calculators, scoring, SRS, search
npm run test:e2e     # after build: crawls every route in both themes, checks axe accessibility, plays every interactive flow
```

`test:e2e` needs a Chromium for Playwright (`npx playwright install chromium`). Set `SHOTS=<dir>` to save screenshots.

### Structure

```
src/
  data/conditions/   one file per specialty, typed as Condition[]
  data/              cases, questions, algorithms, calculators, glossary, updates
  lib/               spaced repetition, mastery, case scoring, search, quiz sessions
  stores/            persisted progress (zustand, localStorage)
  pages/ components/ UI
tests/unit/          vitest: every cross-reference, calculator and scoring rule
tests/e2e/           Playwright crawl, axe audit and user flows
```

To add a condition, append it to the right specialty file. The unit tests will fail until it has complete sections, at least 3 numbers, valid complaint, calculator and algorithm links, and at least one quiz question.

Stack: Vite, React 18, TypeScript, Tailwind CSS, React Router, Zustand, vite-plugin-pwa. Vercel deploys `main`, and `vercel.json` handles the SPA rewrites.
