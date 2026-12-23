# JifunzeAI — Development Plan

Last updated: Phase 1 (Foundation) complete.

This document is the single source of truth for what exists, what is missing and
what comes next. Update the status column as each phase lands.

---

## 1. Where the project stands after Phase 1

### What already worked before Phase 1

- React + Vite front end, Express back end, SQLite file, Electron shell.
- A single-screen dashboard, hard-coded lesson lists and a text-to-speech button.

### What was broken and is now fixed

| Problem | Impact | Fix |
| --- | --- | --- |
| Every source file was saved with a UTF-8 BOM | Vite refused to build the front end (`Unexpected token '﻿'` when reading `package.json`) | BOM stripped from all 11 files; tooling now writes plain UTF-8 |
| `App.jsx` had a JSX syntax error around the card list | Front end could not compile at all | File split into components and pages, syntax error gone |
| `better-sqlite3` native binary was never built (npm 12 blocks install scripts by default) | The API crashed on start with `Could not locate the bindings file` | Replaced with Node's built-in `node:sqlite`, so there is no native module to compile |
| Electron binary was never downloaded (same install-script block) | `npm run dev` could not open the desktop window | Install scripts approved for `electron` and `electron-winstaller` |
| Backend never started in the packaged application | A built installer would show a blank window | Electron now spawns the API with `ELECTRON_RUN_AS_NODE` and waits for health |
| `dotenv` was installed but never loaded | `PORT` / `NODE_ENV` in `.env` were silently ignored | `src/config/env.js` loads and validates configuration once |
| SQLite file lived inside the app folder | Database would be read-only inside `app.asar` | `DATA_DIR` is set to the user profile in the desktop build |
| `frontend/dist` was loaded with `file://` | Absolute asset paths break after packaging | Production loads `http://127.0.0.1:5000`, the API serves the built app |
| One 325-line component held all state and content | Nothing could be reused or tested | Code is organised by responsibility (see below) |

---

## 2. Current architecture

```
JifunzeAI/
├─ frontend/                     React 19 + Vite 6
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ layout/              AppHeader, AppSidebar, ContentToolbar, AppFooter
│  │  │  └─ ui/                  ModuleCard, LearningCard, PageIntro, Notice, ConnectionBadge
│  │  ├─ hooks/                  useSpeech, useStudent, useLessons, useBackendStatus
│  │  ├─ modules/                registry.js (learning areas) + content.js (lesson items)
│  │  ├─ pages/                  OnboardingPage, HomePage, LessonPage, AITeacherPage
│  │  ├─ services/api.js         single fetch wrapper with timeout + typed errors
│  │  ├─ styles/                 tokens.css (design tokens) + app.css
│  │  ├─ App.jsx                 shell: page routing, session state, progress actions
│  │  └─ main.jsx                React entry point
│  └─ public/                    static icons
├─ backend/                      Node 22+ / Express 5
│  ├─ src/
│  │  ├─ config/env.js           dotenv, data directory, CORS origins, port
│  │  ├─ database/               connection.js, migrate.js, migrations/, seed.js
│  │  ├─ middleware/             securityHeaders, notFound, errorHandler
│  │  ├─ routes/                 one router per resource
│  │  ├─ controllers/            request/response only
│  │  ├─ services/               all SQL lives here
│  │  ├─ validators/             input rules per endpoint
│  │  ├─ utils/                  HttpError, validation helpers
│  │  ├─ app.js                  express app factory (no listen)
│  │  └─ server.js               migrations, seed, listen, graceful shutdown
│  └─ data/                      SQLite database (git-ignored)
├─ desktop/main.cjs              Electron window, backend process, child-safety policy
├─ assets/                       brand assets
└─ docs/                         this plan
```

### Data model (migration `001_core_schema`)

`parents`, `languages`, `students`, `lesson_categories`, `lessons`,
`learning_activities`, `progress`, `achievements`, `student_rewards`,
`learning_sessions`, `parental_settings`, `ai_interaction_events`.

Later migrations add:

- `002_learning_attempts` — one row per answered question (step, prompt, kind,
  correct flag, response time). This is what the parent report reads.
- `003_lesson_content` — `lesson_content(lesson_id, language_code, payload)`, the
  lesson body per language, seeded from `backend/src/database/content/*.json`.

Design rules enforced in the schema:

- A child is stored as a first name, an age and a level. Nothing else.
- Deleting a `students` row cascades to progress, rewards, sessions, settings
  and AI safety events.
- `progress` is unique per learner and lesson, so repeating a lesson updates the
  row instead of creating duplicates.
- `ai_interaction_events` stores metadata only (event type, risk level,
  category, latency). Message text is never stored.
- New parental settings start closed: no AI chat, no microphone, no voice
  retention.

### API surface (v1)

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Status, version, database reachability |
| GET | `/api/categories` | Learning areas with lesson counts |
| GET | `/api/lessons?category=slug` | Lesson list, optionally per area |
| GET | `/api/lessons/:id` | One lesson |
| GET | `/api/lessons/:id/content?lang=en\|sw` | Lesson body in a language (falls back to English) |
| POST | `/api/students` | Create a learner profile (name + age 4–7) |
| GET | `/api/students/:id` | Read a learner profile |
| GET | `/api/students/:id/summary` | Stars, completions and recent activity |
| GET | `/api/students/:id/home` | Level, streak, today's goal and next lesson |
| POST | `/api/attempts` | Record one answered question from the lesson player |
| POST | `/api/progress` | Record or repeat a lesson |
| GET | `/api/progress/:studentId` | Full progress history |
| GET | `/api/parents/status` | Is a parent PIN set, is the area locked |
| POST | `/api/parents/pin` | Create the parent PIN (first run only) |
| PUT | `/api/parents/pin` | Change the PIN (requires a session) |
| POST | `/api/parents/unlock` | Exchange the PIN for a 30-minute session token |
| POST | `/api/parents/lock` | Revoke the session token |
| GET | `/api/parents/overview` | Per-child stars, accuracy, strengths, settings |
| PUT | `/api/parents/settings/:studentId` | Save screen-time limit and safety toggles |

Parent routes other than `status`, `pin` (POST) and `unlock` require the session
token in the `x-parent-token` header. Tokens live in memory only, so closing the
app locks the parent area again. Five wrong PIN attempts cause a 60-second
lockout (`429`).

Errors always return `{ "error": { "message", "code" } }`. Stack traces stay in
the local log.

---

## 3. Phase roadmap

Status legend: ✅ done · ▶ next · ☐ planned

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Foundation: architecture, Electron, React, Express, database, branding | ✅ |
| 2 | UI/UX: child interface polish, parent interface shell, routing, navigation | ✅ |
| 3 | Literacy: alphabet, phonics, word building, reading, spelling | ☐ |
| 4 | Visual learning: picture dictionary, objects, animals, transport, body | ☐ |
| 5 | Communication: speaking academy, polite words, conversations | ☐ |
| 6 | Kenya discovery: counties map, geography, wildlife, government, sports | ☐ |
| 7 | World explorer: continents, oceans, countries, flags, mountains | ☐ |
| 8 | Additional academics: mathematics, shapes, colours, stories, songs, games | ☐ |
| 9 | AI integration: tutor, speech, moderation, personalisation | ☐ |
| 10 | Parent dashboard: profiles, reports, settings, PIN gate | ✅ |
| 11 | Security and testing: unit, integration, desktop and child-safety tests | ☐ |
| 12 | Production: installer, documentation, QA | ☐ |

### Phase 2 — planned work (next)

1. Real navigation with `react-router-dom` so deep links and back/forward work.
2. Parent and teacher area shell: profile switcher, progress report, settings,
   protected by a parent PIN (`parental_settings` already models the limits).
3. Lesson player frame shared by every module: listen → practise → quiz → reward.
4. KiSwahili language switch using the `languages` table and `speechSynthesis`
   `sw-KE` voices.
5. Accessibility and child-usability pass: keyboard focus order, contrast
   checks, minimum 44px hit areas, reduced-motion support.

### Added since Phase 1

- **Practice paper** (`components/practice/PracticePaper.jsx`): every Writing and
  Mathematics lesson now includes a blank ruled sheet with a faded guide letter,
  number or sum. The child writes with a finger, pen or mouse on a canvas layer;
  the guide chips switch what is being traced and "Clear paper" starts again.
  Handwriting recognition (feature 12) will score these strokes in a later phase.
- **Real photographs**: 51 photos (27 lesson covers, 24 object pictures) are
  bundled in `frontend/public/images`, so they work offline. `LessonImage`
  falls back to the emoji when a picture is missing. Sources: docs/IMAGE_CREDITS.md.
- **Map links**: Kenya lessons offer "Open … in Google Maps", which launches the
  default browser from the desktop app instead of browsing inside the window.
- **Pronunciations**: learning cards show a written guide such as `EL-uh-fuhnt`
  instead of relying on spoken playback (the card still speaks when tapped).
- **Animals lesson rebuilt**: 30 animals with real photographs, split into
  Domestic animals (12) and Wild animals (18), using the grouped content shape
  `{ groups: [{ title, emoji, items }] }` that `getLessonGroups()` normalises.

### Stage A — Learning home and design system (done)

- Tokens extended: type scale, motion, focus ring, brand gradients, `--radius-xl`.
- `GET /api/students/:id/home` returns level, streak, today's goal and the lesson
  to continue in one request (`studentService.getStudentHome`). Dates are compared
  with `date(..., 'localtime')` because timestamps are stored in UTC.
- New home: level pill, greeting, Continue Learning, streak, daily goal ring,
  recommendation (area with the fewest completed lessons), learning areas, achievement.
- `HeroScene` SVG replaces emoji as the home artwork; `GoalRing`, `ErrorBoundary`
  and loading skeletons added. Reduced-motion and `:focus-visible` rules added.
- `useStudent` now re-validates the saved profile against the database, so a stale
  profile after a database reset returns to onboarding instead of empty screens.
- The Alphabet hero photograph was swapped for letter blocks (the Wikipedia
  "Alphabet" lead image was a glyph specimen, not suitable for children).

### Stage B — Shared lesson player (done)

- `buildLessonPlan()` turns any lesson's content into five steps:
  discover → listen → practise → challenge → celebrate.
- Activities adapt to the content: picture lessons use photo → name (practise) and
  name → photo (challenge); text-only lessons use matching letter/number tiles; the
  Writing and Mathematics areas practise on the tracing paper instead.
- Answers are stored in `learning_attempts` (migration `002_learning_attempts`) via
  `POST /api/attempts`, which is what the parent report will read later.
- Stars: 1 for finishing, 2 for 60% or more correct, 3 for 90% or more.
- Every step has speech (normal and slow) and feedback never scolds a child.

### Stage C — Parent area (done)

- New route `/parents/*` and `services/parentService.js`. The PIN is stored as
  `scrypt$<salt>$<hash>` (`crypto.scryptSync`), compared with `timingSafeEqual`,
  and never logged. Five failures lock the area for 60 seconds.
- Unlock returns a 64-character session token that the client keeps in React
  state only (no `localStorage`), sent as `x-parent-token`. `POST /parents/lock`
  revokes it; the token dies with the process, so restarting the app re-locks
  the parent area.
- `ParentPage` (`frontend/src/pages/ParentPage.jsx`) has three states: first-run
  PIN setup, unlock, and the dashboard. The dashboard shows one card per child
  with stars, completed lessons, this week's minutes, accuracy, "Strengths" and
  "Needs more practice" chips, plus per-child daily limit, difficulty mode and
  microphone/AI toggles saved through `PUT /parents/settings/:studentId`.
- The gear button in the header opens the parent area; "Back to learning"
  returns the child to the normal app without reloading.
- CORS now allows `PUT` and the `x-parent-token` header — without this the
  dashboard silently failed in the browser.

### Stage D — Content in the database and English/Kiswahili (done)

- `lesson_content` (migration `003`) stores each lesson body per language.
  `scripts/export-content.mjs` writes the English payload out of
  `frontend/src/modules/content.js`; `scripts/export-content-sw.mjs` writes the
  Kiswahili payload from a word map. `seed.js` upserts both into the database.
- `GET /api/lessons/:id/content?lang=sw` returns
  `{ lessonId, language, fallback, content }`. `fallback: true` means that
  language is not translated yet and English was served instead.
- `useLessonContent` fetches that body; if the request fails the page quietly
  keeps using the bundled content, so a missing server never blanks a lesson.
- Header has an EN/SW switch persisted in `localStorage`
  (`jifunzeai.language`), `modules/i18n.js` holds the string table with English
  fallback, and speech is asked for the matching voice.
- Kiswahili now covers the two animal lessons (30 animals); `images.js` maps the
  Kiswahili words to the same photographs. Untranslated lessons show a short
  notice instead of silently mixing languages.

### Stage E — Full Kiswahili coverage and PIN change (done)

- All 29 lessons are translated. `scripts/export-content-sw.mjs` now holds a
  per-lesson translation table keyed by the English label, so a word that
  appears in two lessons ("Lion" in Animals and in Wildlife) keeps the right
  sentence in each place. A lesson is only written when every item is
  translated; `seed.js` then upserts all 29 into `lesson_content`.
- Kiswahili words get a syllable pronunciation guide (`NG'O-mbe`, `ki-TA-bu`,
  `nye-KU-ndu`) with the stressed penultimate syllable in capitals, instead of
  an English respelling that would teach the wrong sound.
- `images.js` maps the Kiswahili labels (Tofaa, Ndizi, Karoti, Kiti, Gari …) to
  the same bundled photographs, so picture lessons stay photographic in SW.
- The interface table in `modules/i18n.js` now covers the home screen, lesson
  pages, the five-step player, answer feedback, onboarding, the AI teacher,
  sidebar, toolbar and footer. Values support placeholders:
  `t("home.greeting", { greeting, name })`.
- The parent area can change the PIN (`PUT /parents/pin` with the current PIN).
  `POST /parents/pin` is first-run only and answers `409 PIN_ALREADY_SET`
  afterwards, which closes a hole where anyone could have replaced the PIN.

### Stage F — Automated tests and quality fixes (done)

- `npm test` runs 20 tests with Node's built-in runner (`node --test`):
  `backend/test/api.test.js` drives the real Express app for health, categories,
  lessons, per-language content and fallback, learner creation, attempts, parent
  authentication, settings validation and lock; `backend/test/parent.test.js`
  covers PIN hashing, the five-attempt lockout, session revoke and the
  "needs practice" rule.
- Every run gets its own throwaway database (`DATA_DIR` in `backend/testlib`),
  so tests can never touch real learning data. The API is reached over a local
  socket, because some Windows machines run a proxy that intercepts `127.0.0.1`.
- "Needs more practice" no longer lists an area at 90% or above, so a single
  perfect answer can no longer appear as a weakness.

### Photo coverage (done)

- Every lesson card now has a real photograph instead of an emoji: alphabet and
  phonics example words, reading sentences, greetings, polite words,
  conversations, manners, hygiene, safety, Kenya symbols and counties, tourist
  places, continents, oceans, country flags, shapes and colours, and story
  covers. `scripts/fetch-item-photos.mjs` downloads them from Wikipedia's
  pageimages API into `frontend/public/images/items`, and the sources are listed
  in `docs/IMAGE_CREDITS.md`.
- Phrases and sentences are matched by their exact label in `LABEL_PHOTOS`
  rather than a squeezed key, because a Kiswahili sentence such as
  "Tunacheza na mpira." cannot be reduced to a reliable single word.
- Letter tracing, number writing and addition keep their large glyph on the
  card: a photograph of the letter "A" would teach nothing, so the lesson hero
  photo carries the real-world context instead.
- Shapes and colours use real objects a child knows — an orange for a circle, a
  window for a square, a pyramid for a triangle, a tomato for red, a banana for
  yellow — instead of flat colour swatches.

### Sentence practice (done)

- Speaking and manners lessons use `SentenceStep` instead of the picture grid:
  one short sentence at a time, a photograph that carries the meaning, the
  sentence spoken automatically when it appears, a normal and a slow voice, and
  Previous / Next with "Sentence 1 of 5".
- The label is the sentence in Greetings and Polite Words ("Good morning!").
  In Conversations and in every Manners lesson the label names the topic
  ("Wash your hands", "Meeting someone"), so the player reads the detail —
  "Use soap and water for 20 seconds." — and shows the topic as a small
  uppercase heading.

### Progress and badges (done)

- `backend/src/services/badgeService.js` computes eight badges from progress the
  app already stores: first lesson, five and ten lessons, ten stars, a perfect
  lesson, a three-day streak, three learning areas, and three reading lessons.
- Nothing is written to `student_rewards`, so a badge can never drift out of
  date, and no migration was needed. A badge is `earned` when its measured value
  reaches its target; the interface shows `3/5` instead of `7/5`.
- `countStreak` counts consecutive days ending today **or yesterday**, so a child
  who has not opened the app yet today does not lose yesterday's streak.
- `GET /students/:id/achievements` returns the totals, every badge with its
  progress, and the next badge worth chasing.
- `ProgressPage` shows four stat tiles, the next badge, and a grid where earned
  badges are coloured and locked ones show a progress bar.

### AI teacher (done)

- `frontend/src/modules/teacher.js` holds four conversations — Greetings,
  Animals, Counting, Manners — with five questions each, written in English and
  Kiswahili. Every question has two prepared answers, one kind correction, and
  one celebration line.
- `AITeacherPage` runs the conversation: the teacher speaks each question with
  the same sentence voice as the lessons (normal and slow), waits for a tap,
  speaks the feedback, then moves on. A finished conversation shows stars and
  offers another topic.
- This is deliberately **not** a language model. A generative teacher could ask
  a five-year-old for a name, an address or a photo, or answer with something
  unplanned; a script cannot. No microphone, no free text, no network, no
  profiling beyond the local attempt log.
- `backend/test/teacher-dialogue.test.js` imports the script and fails if a
  topic loses a step, a question or correction is missing in either language, or
  a question is repeated.

#### Optional online mode (opt-in, off by default)

- `POST /api/ai/suggest` is the only route that talks to OpenAI. It is refused
  with `403 AI_DISABLED` unless the parent switched `ai_chat_enabled` on for that
  child, and with `503 AI_NOT_CONFIGURED` when `OPENAI_API_KEY` is missing.
- The model may only choose one existing lesson and write two sentences. Its
  answer is discarded — and the scripted teacher used instead — if the lesson id
  is unknown, the text contains a question mark, a link, markdown, or is longer
  than 220 characters. See `resolveSuggestion` in `services/aiService.js`.
- Only the lesson catalogue and the language leave the machine; no name, age,
  answers or audio are sent. One suggestion per child per ten minutes is cached.
- The key lives in `backend/.env`, which git ignores; `backend/.env.example`
  documents the variable. Tests force `OPENAI_API_KEY=""` so the suite never
  spends money or depends on the network.

### Known gaps after Stage F

- Kiswahili lesson text is a first pass written in-house; a native-speaker
  review before release would be honest and cheap.
- The parent area itself stays English — it is the adult interface.
- Some photographs are weak for teaching (the goat is photographed from behind).
- A forgotten parent PIN can only be cleared by deleting the app data, which
  also removes progress. A documented recovery flow is still missing.
- Tests cover the API and the parent service; there are no component or
  end-to-end tests yet.

### Known gaps to close later

- Brand assets: a real `assets/jifunzeai.ico` (256×256) is required for the
  Windows window icon and installer. The SVG is a placeholder.
- Real photography for picture lessons (Phase 4). Emoji are placeholders.
- Automated tests; Phase 11 adds them.
- Government, sports and airport data (features 36–38) must be fetched from a
  trusted source at release time, never hard-coded permanently.

---

## 4. Decisions log

- **`node:sqlite` instead of `better-sqlite3`.** Electron 39 ships Node 22.22
  with `node:sqlite` enabled (verified locally). This removes native-module
  rebuilds, so `electron-builder` never has to rebuild binaries for the Electron
  ABI. The trade-off is an experimental-feature warning in the log.
- **Production runs the SPA from the API origin.** Same-origin requests mean no
  CORS in the packaged app and one CSP for the whole product.
- **No remote fonts.** The Google Fonts import was removed so the interface
  looks correct offline; the font stack prefers installed Nunito, then Segoe UI.
- **`backend/data` stays out of Git.** Learner progress is personal data.
