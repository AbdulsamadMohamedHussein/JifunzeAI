<div align="center">

<img src="docs/banners/hero.svg" alt="JifunzeAI — Learn. Read. Speak. Discover." width="100%" />

<br />
[![React](https://img.shields.io/badge/React-19-2F6FED?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Electron](https://img.shields.io/badge/Electron-39-102B55?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org)
[![Node](https://img.shields.io/badge/Node.js-22%2B-3FBF7F?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![SQLite](https://img.shields.io/badge/SQLite-node%3Asqlite-FFCA51?style=for-the-badge&logo=sqlite&logoColor=102B55)](https://nodejs.org/api/sqlite.html)
[![Platform](https://img.shields.io/badge/Windows-10%2F11-7FB6FF?style=for-the-badge&logo=windows&logoColor=white)](#)
[![Phase](https://img.shields.io/badge/Phase-1%20Foundation%20complete-3FBF7F?style=for-the-badge)](#-roadmap)

**A safe, offline-first AI teacher for Kenyan children aged 4–7.**
JifunzeAI teaches reading, writing, speaking, good manners, Kenyan and world knowledge — through real pictures, sound and short guided lessons, on a Windows PC at home or in class.

</div>

---

<div align="center">

### Inside the app

<table>
<tr>
<td width="50%"><img src="docs/screenshots/animals.png" alt="Animals Around Us lesson with real photographs and pronunciation guides" /></td>
<td width="50%"><img src="docs/screenshots/world-explorer.png" alt="World Explorer learning area with real photographs" /></td>
</tr>
<tr>
<td align="center"><sub><b>Picture lessons</b> — 30 animals, real photographs, written pronunciation, domestic vs wild</sub></td>
<td align="center"><sub><b>World Explorer</b> — every learning area is data-driven and photo-backed</sub></td>
</tr>
<tr><td colspan="2">&nbsp;</td></tr>
<tr>
<td width="50%"><img src="docs/screenshots/alphabet-cards.jpg" alt="My First Alphabet lesson with a real photograph on every letter card" /></td>
<td width="50%"><img src="docs/screenshots/hygiene-cards.jpg" alt="Personal Hygiene lesson with photographs for hand washing, brushing teeth, bathing and clean water" /></td>
</tr>
<tr>
<td align="center"><sub><b>Even the alphabet</b> — every card is a photograph, not an emoji</sub></td>
<td align="center"><sub><b>Manners and hygiene</b> — hand washing, toothbrush, bath, clothes and clean water</sub></td>
</tr>
<tr><td colspan="2">&nbsp;</td></tr>
<tr>
<td width="50%"><img src="docs/screenshots/speaking-area.jpg" alt="Speaking Academy with photographs of young students" /></td>
<td width="50%"><img src="docs/screenshots/sentence-step.jpg" alt="Listen and say it: one short sentence at a time with a normal and a slow voice" /></td>
</tr>
<tr>
<td align="center"><sub><b>Speaking Academy</b> — real students, not stock symbols</sub></td>
<td align="center"><sub><b>Listen and say it</b> — one short sentence, normal and slow voice, then repeat</sub></td>
</tr>
<tr><td colspan="2">&nbsp;</td></tr>
<tr>
<td width="50%"><img src="docs/screenshots/ai-teacher.jpg" alt="AI Teacher: four topics chosen by the child" /></td>
<td width="50%"><img src="docs/screenshots/ai-answer.jpg" alt="A kind correction: The lion roars. The cow says moo." /></td>
</tr>
<tr>
<td align="center"><sub><b>AI teacher</b> — four conversations, spoken aloud, no microphone</sub></td>
<td align="center"><sub><b>Kind correction</b> — a wrong tap teaches, it never shows a red cross</sub></td>
</tr>
<tr><td colspan="2">&nbsp;</td></tr>
<tr>
<td colspan="2"><img src="docs/screenshots/kiswahili.jpg" alt="The same app in Kiswahili: MASOMO YANGU, A - Asali, B - Bata, Ch - Chai" /></td>
</tr>
<tr>
<td colspan="2" align="center"><sub><b>Kiswahili</b> — the whole interface and all 29 lessons, with English as a fallback</sub></td>
</tr>
<tr><td colspan="2">&nbsp;</td></tr>
<tr>
<td colspan="2"><img src="docs/screenshots/progress.jpg" alt="My progress: stars, lessons done, day streak and eight badges" /></td>
</tr>
<tr>
<td colspan="2" align="center"><sub><b>My progress</b> — stars, streak and eight badges, all computed from what the child actually finished</sub></td>
</tr>
</table>

</div>

<img src="docs/banners/worlds.svg" alt="Nine learning worlds" width="100%" />

## Why JifunzeAI

Most learning apps for this age group are built for fast internet, a tablet and a credit card. JifunzeAI is built for a shared Windows laptop in Nairobi, Kisumu or Garissa: it installs once, works without internet, and never asks a child for personal information.

- **Local first.** Photos, lessons and progress live on the device. No account, no sign-up.
- **Data driven.** Lessons, learning areas and object pictures come from the database — adding content never means rewriting screens.
- **Child sized.** Large tap targets, short sentences, spoken words and a written pronunciation guide for every new word.
- **Safe by default.** Cameras, microphones and notifications are denied until a parent switches them on.

## What works today

| Area | Status |
| --- | --- |
| Onboarding (first name + age 4–7) | ✅ working |
| Nine learning areas, 29 lessons | ✅ seeded in SQLite |
| Learning home (level, streak, daily goal, Continue Learning) | ✅ working |
| Five-step lesson player (discover → listen → practise → challenge → celebrate) | ✅ working |
| Real photographs | ✅ 152 photos bundled offline, every card except letter and number glyphs |
| Picture lessons (animals, fruits, objects, transport) | ✅ domestic / wild grouping |
| Pronunciation guides | ✅ e.g. `EL-uh-fuhnt`, `KROK-uh-dyle` |
| Practice paper with tracing guide (Writing, Maths) | ✅ canvas, finger / pen / mouse |
| Stars, completion and learner summary | ✅ saved locally per learner |
| Attempt-level records for parent reports | ✅ `learning_attempts` table |
| Parent area with 4–6 digit PIN | ✅ scrypt hash, 30-minute session, PIN change |
| Per-child screen-time limit and safety toggles | ✅ saved in `parental_settings` |
| English / Kiswahili switch | ✅ all 29 lessons translated, English fallback |
| Online / offline indicator | ✅ live health badge |
| Kenya lessons → Google Maps | ✅ opens in the default browser |
| Speaking to the AI teacher | ✅ four scripted, offline conversations with voice |
| Badges and progress | ✅ eight badges computed from real progress, plus a child-facing progress page and a parent one |

## The AI teacher

<img src="docs/banners/ai.svg" alt="The friendly teacher" width="100%" />

The teacher is a **scripted conversation**, not a generative model. That is a deliberate safety choice for a 4–7 year old: it cannot invent a sentence, ask for personal information, or go off-topic.

- **Four topics** — Greetings, Animals, Counting, Manners — with five questions each, fully bilingual.
- **The same voice as the lessons** reads every question, with a normal and a slow button, and reads the answer feedback too.
- **Two prepared answers per question.** A wrong tap gets a gentle correction ("The lion roars. The cow says moo.") instead of a red cross.
- **Every line is written in [`frontend/src/modules/teacher.js`](frontend/src/modules/teacher.js)** and the tests fail if a question or a correction is missing in either language.

No microphone, no free text, no network call, no profile of the child's answers beyond the local attempt log.

### Optional online mode

Off by default. The scripted teacher is the product; the online one is a small opt-in extra for parents who want it.

1. Copy [`backend/.env.example`](backend/.env.example) to `backend/.env` (git-ignored).
2. Add your own key: `OPENAI_API_KEY=...`. Never commit it — this repository is public.
3. Restart the API, then in the parent area switch **AI teacher** on for that child.
4. The AI Teacher page shows **"My idea for today"**: one of the 29 existing lessons, chosen by the model, with two short sentences of encouragement in the child's language.

**What leaves the machine:** the lesson list and the child's language. No name, no age, no answers, no audio, no microphone.

**Guard rails:** the reply must name a lesson that exists in our own table, must not contain a question mark, links, markdown, or more than 220 characters — otherwise it is thrown away and the scripted teacher is used. One request per child every 10 minutes is cached server-side to keep cost near zero.

Turn the setting off and the app is exactly as offline as before.

<img src="docs/banners/safety.svg" alt="Child safety first" width="100%" />

## Child safety

- **Parent-controlled onboarding.** A profile is created by an adult with a first name and an age — no email, no photo, no location.
- **No adverts, no chat rooms, no strangers, no open browsing.** External links (maps) leave the app and open in the system browser.
- **Permission policy.** `setPermissionRequestHandler` denies camera, microphone and notifications at the Electron session level until a parent enables them in settings.
- **Voice is not retained.** `parental_settings.retain_voice_recordings` defaults to `0`.
- **AI metadata only.** The safety table stores event type, risk level and latency — never the child's words.
- **Local only.** The API binds to `127.0.0.1` and is never exposed to a network.
- **Delete means delete.** Learner rows cascade to progress, rewards, sessions and settings.

## Architecture

```
JifunzeAI/
├─ frontend/                 React 19 + Vite 6
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ layout/          AppHeader · AppSidebar · ContentToolbar · AppFooter
│  │  │  ├─ ui/              LearningCard · ModuleCard · LessonImage · Notice …
│  │  │  └─ practice/        PracticePaper (tracing canvas)
│  │  ├─ hooks/              useSpeech · useStudent · useLessons · useLessonContent · useBackendStatus
│  │  ├─ modules/            registry.js · content.js · images.js · activities.js · i18n.js
│  │  ├─ pages/              Onboarding · Home · Lesson · Parent · AITeacher
│  │  ├─ services/api.js     typed fetch wrapper with timeout + friendly errors
│  │  └─ styles/             tokens.css · app.css
│  └─ public/images/         lessons/ · animals/ · items/   (offline photos)
├─ backend/                  Express 5 · node:sqlite
│  ├─ src/
│  │  ├─ config/             env.js
│  │  ├─ database/           connection · migrate · migrations · seed · content/*.json
│  │  ├─ routes/ controllers/ services/ validators/ middleware/ utils/
│  │  ├─ app.js              express app factory
│  │  └─ server.js           migrations → seed → listen → graceful shutdown
│  ├─ test/                  api.test.js · parent.test.js
│  └─ testlib/               throwaway database + request helper
├─ scripts/                  export-content.mjs · export-content-sw.mjs · fetch-item-photos.mjs
├─ desktop/main.cjs          Electron window, API process, child-safety policy
├─ docs/                     DEVELOPMENT_PLAN.md · IMAGE_CREDITS.md · banners/
└─ assets/                   brand assets
```

### Database

SQLite via Node's built-in `node:sqlite` — no native module, so packaging never needs an ABI rebuild.

`parents` · `languages` · `students` · `lesson_categories` · `lessons` · `learning_activities` · `progress` · `achievements` · `student_rewards` · `learning_sessions` · `parental_settings` · `ai_interaction_events` · `learning_attempts` · `lesson_content`

`progress` is unique per learner and lesson, so repeating a lesson updates it instead of duplicating rows. `lesson_content` holds one row per lesson and language (`en`, `sw`) and is seeded from `backend/src/database/content/`.

### API

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Status, version, database reachability |
| `GET` | `/api/categories` | Learning areas with lesson counts |
| `GET` | `/api/lessons?category=reading` | Lessons, optionally per area |
| `GET` | `/api/lessons/:id` | One lesson |
| `GET` | `/api/lessons/:id/content?lang=sw` | Lesson body per language, English fallback |
| `POST` | `/api/students` | Create a learner profile |
| `GET` | `/api/students/:id/home` | Level, streak, today's goal, lesson to continue |
| `GET` | `/api/students/:id/summary` | Stars, completions, recent activity |
| `POST` | `/api/progress` | Record or repeat a lesson |
| `GET` | `/api/progress/:studentId` | Full progress history |
| `POST` | `/api/attempts` | Record one answer inside the lesson player |
| `GET` | `/api/parents/status` | Is a PIN set, is the area locked |
| `POST` | `/api/parents/pin` | Create the parent PIN (first run only) |
| `PUT` | `/api/parents/pin` | Change the PIN using the current one |
| `POST` | `/api/parents/unlock` | Exchange the PIN for a session token |
| `POST` | `/api/parents/lock` | Revoke the session token |
| `GET` | `/api/parents/overview` | Per-child stars, accuracy, strengths, settings |
| `PUT` | `/api/parents/settings/:studentId` | Save screen-time limit and safety toggles |

Errors always answer `{ "error": { "message", "code" } }`; stack traces stay in the local log.

**Parent session.** The PIN is stored as `scrypt$<salt>$<hash>` and compared in constant time. A correct PIN returns a 64-character token that the client keeps in memory and sends as `x-parent-token`; tokens expire after 30 minutes, die with the process, and are revoked by `POST /api/parents/lock`. Five wrong attempts lock the area for 60 seconds. Creating a PIN only works once — after that it must be changed with `PUT /api/parents/pin`, so a child cannot reset the gate.

## Quick start

**Requirements:** Windows 10/11 and Node.js 22.13+ (Node 24 LTS recommended).

```powershell
git clone https://github.com/AbdulsamadMohamedHussein/JifunzeAI.git
cd JifunzeAI

npm install
npm install --prefix frontend
npm install --prefix backend
```

If npm blocks dependency install scripts, approve them once:

```powershell
npm install-scripts approve electron electron-winstaller
```

Run the whole stack — API, Vite and the desktop window:

```powershell
npm run dev
```

Or one piece at a time:

```powershell
npm run dev:server     # API on http://127.0.0.1:5000
npm run dev:web        # Browser UI on http://127.0.0.1:5173
npm run dev:desktop    # Electron window
npm test               # backend API and parent-PIN tests (throwaway database)
```

### Build the Windows app

```powershell
npm run build          # production front end
npm run package        # NSIS installer in release/
npm run package:dir    # unpacked app (fast smoke test)
```

The packaged app stores the database in `%APPDATA%\JifunzeAI\data`, so progress survives updates.

## Configuration

Copy `backend/.env.example` to `backend/.env`:

| Variable | Default | Meaning |
| --- | --- | --- |
| `NODE_ENV` | `development` | `production` serves the built UI and hides internals |
| `HOST` / `PORT` | `127.0.0.1` / `5000` | Local API address |
| `CORS_ORIGINS` | Vite origins | Allowed browser origins in development |
| `DATA_DIR` | `backend/data` | SQLite location |
| `SERVE_FRONTEND` | `false` | Serve `frontend/dist` from the API process |

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Foundation: architecture, Electron shell, API, database, branding | ✅ |
| 2 | UI/UX: learning home, shared lesson player, parent area | ✅ |
| 3 | Literacy: alphabet, phonics, word building, reading, spelling | ☐ |
| 4 | Visual learning: full picture dictionary, human body | ☐ |
| 5 | Communication: speaking academy, conversations | ☐ |
| 6 | Kenya discovery: 47 counties map, government, sports, airports | ☐ |
| 7 | World explorer: countries, flags, mountains | ☐ |
| 8 | Mathematics, shapes, colours, songs, games | ☐ |
| 9 | AI tutor: voice, moderation, personalisation | ✅ scripted conversations; free-form generation deliberately not used |
| 10 | Parent dashboard: reports, PIN, limits | ✅ |
| 11 | Testing: unit, integration, desktop, child-safety | ▶ 20 API/service tests |
| 12 | Production: installer, documentation, QA | ☐ |

Detailed notes, decisions and known gaps: **[docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md)**.

## Engineering notes

- **`node:sqlite` over `better-sqlite3`.** Electron 39 ships Node 22.22 with SQLite enabled, so there is no native rebuild step and `electron-builder` stays simple. Trade-off: an experimental-feature warning in the log.
- **Same-origin production.** The packaged app loads `http://127.0.0.1:5000` served by the API, so there is no CORS and one Content-Security-Policy covers the product.
- **Proxy-proof localhost.** The Electron session is pinned to `direct` so a school proxy can never intercept traffic to `127.0.0.1`.
- **Offline-safe fonts.** No remote font imports; the stack prefers an installed Nunito, then Segoe UI.
- **BOM-free source.** Vite refuses to build when `package.json` starts with a UTF-8 BOM — the repo is normalised to plain UTF-8.

## Credits

Photographs come from Wikipedia / Wikimedia Commons and are stored locally for offline use. Sources are listed in **[docs/IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md)** — review and record author + licence before a commercial release.

Icons by [Lucide](https://lucide.dev). Built with React, Vite, Express and Electron.

## Licence

Source-available for review and collaboration. All rights reserved © JifunzeAI.
Contact the author before redistributing or publishing builds.

<div align="center">

**Made with ❤️ for the next generation of Kenyan learners.**

</div>
