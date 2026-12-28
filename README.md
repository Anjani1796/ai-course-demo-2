# Sahaay — AI Course Demo (`ai-course-demo-2`)

Classroom customer-support demo for the **ai-course-demo** project.

Live site: **[https://ai-course-demo-2-sage.vercel.app](https://ai-course-demo-2-sage.vercel.app)**

This README explains **how the project was created** and **how each piece was integrated** (UI → chat → Supabase → feedback → Vercel CI/CD).

For the earliest Vite/React coding steps in plain English, also see [`BUILD_GUIDE.md`](./BUILD_GUIDE.md).

---

## What it does

| Feature | Behavior |
| --- | --- |
| Holiday UI | Christmas / New Year theme, snowfall, festive banner |
| FAQ cards | Three sample Q&A cards (demo data) |
| Support chat | Canned keyword replies (no live AI) |
| Chat logging | Each send writes to Supabase `chat_events` |
| Classmate feedback | Rating + comment → Supabase `classmate_feedback` |
| CI/CD | Push to `main` on GitHub → Vercel rebuilds automatically |

**Not included (on purpose):** live LLM API, login, real orders/payments.

---

## How the project was created (timeline)

```text
1. Scaffold          Vite + React (JS) classroom starter
2. Product UI        Sahaay brand, FAQs, chat, demo badges
3. Canned replies    Keyword helper (return / order / shipping / holiday)
4. Holiday theme     Festive colors, fonts, snowfall, banner
5. Supabase          Browser client + chat_events inserts
6. Feedback panel    Classmate feedback → classmate_feedback table
7. Host + CI/CD      GitHub repo → Vercel continuous deploy
```

### 1. Scaffold (Vite + React)

```bash
npm create vite@latest . -- --template react
npm install
npm run dev
```

This created the browser shell (`index.html`), entry (`src/main.jsx`), and the main screen (`src/App.jsx`).

### 2. Product UI

`App.jsx` replaced the Vite starter counter with:

- Header (brand mark **S** + title **Sahaay** + **demo data** badge)
- Intro copy
- FAQ grid (map over a small array)
- Chat window + input + Send
- Footer

Styles live in `src/index.css` (page atmosphere) and `src/App.css` (components).

### 3. Canned chat replies

`cannedReply()` inspects the user message for keywords and returns a fixed demo sentence.  
That matches the classroom rule: **teach the chat UI without calling a live model**.

### 4. Holiday theme

Later UI pass added:

- Deep pine / gold / crimson palette
- Fraunces + DM Sans fonts
- CSS snowfall layer
- Banner: Merry Christmas · Happy New Year 2026
- Festive FAQ and starter chat copy

### 5. Supabase integration

Installed the browser client:

```bash
npm install @supabase/supabase-js
```

`src/supabase.js` creates a client from Vite env vars:

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Project URL (`https://….supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Public anon key (`eyJ…`) |

**Why `VITE_`?** Vite only exposes env vars that start with `VITE_` to the browser.  
`NEXT_PUBLIC_*` is for Next.js and will **not** work here unless renamed.

On each chat send, the app calls `logChatEvent()` twice (user + assistant) → table `chat_events`.

Database objects were created with SQL (tables + Row Level Security). See the full Sahaay schema notes in the course materials / Supabase SQL editor (`faq_entries`, `classmate_feedback`, `chat_events`).

### 6. Feedback panel

`src/Feedback.jsx` adds a **Classmate feedback** form under the chat:

- Sample task dropdown
- 1–5 rating
- Optional comment
- Submit → `submitFeedback()` → table `classmate_feedback`

### 7. GitHub + Vercel (CI/CD)

1. Code lives on GitHub: [Anjani1796/ai-course-demo-2](https://github.com/Anjani1796/ai-course-demo-2)
2. Vercel project is linked to that repo
3. Every push to `main` triggers a production build
4. Env vars must be set in **Vercel → Settings → Environment Variables**, then **redeploy**

Verified with a visible banner badge (`CI/CD probe`) that appeared on the live URL after push.

---

## Architecture (how pieces connect)

```text
┌─────────────────────────────┐
│  Browser (Vercel static)    │
│  React + Vite build         │
│                             │
│  App.jsx                    │
│   ├─ FAQs (local array)     │
│   ├─ Chat (cannedReply)     │──logChatEvent──┐
│   └─ Feedback.jsx           │──submitFeedback┤
│                             │                │
│  supabase.js                │                │
│   createClient(VITE_*)      │                │
└─────────────────────────────┘                │
                                               ▼
                                    ┌──────────────────────┐
                                    │  Supabase Postgres   │
                                    │  chat_events         │
                                    │  classmate_feedback  │
                                    │  faq_entries (seed)  │
                                    └──────────────────────┘

GitHub main ──push──► Vercel build ──► *.vercel.app
```

---

## Repo map

```text
ai-course-demo-2/
├── README.md              ← this walkthrough
├── BUILD_GUIDE.md         ← early step-by-step coding guide
├── .env.example           ← required VITE_ variable names
├── index.html             ← page title + fonts
├── package.json           ← scripts + dependencies
├── vite.config.js
├── netlify.toml           ← optional / earlier host config
└── src/
    ├── main.jsx           ← React entry
    ├── App.jsx            ← layout, FAQs, chat, holiday UI
    ├── App.css            ← component styles
    ├── index.css          ← global theme + snowfall
    ├── Feedback.jsx       ← classmate feedback panel
    └── supabase.js        ← Supabase client + inserts
```

---

## Run locally

```bash
git clone https://github.com/Anjani1796/ai-course-demo-2.git
cd ai-course-demo-2
npm install
cp .env.example .env
# edit .env with real VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Try

- Chat: `track my order`, `holiday shipping`, `return`
- Feedback: rate a sample task and submit
- Footer should show **Supabase logging on** when env vars are loaded

---

## Vercel env vars (required for logging)

In the Vercel project for this repo, add **exactly**:

```bash
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...your_anon_key...
```

Then **Redeploy** (Vite bakes env into the client at build time).

Do **not** put service-role / JWT secrets into `VITE_*` variables.

---

## Integration checklist

| Integration | File(s) | Status |
| --- | --- | --- |
| Vite + React app | `package.json`, `src/main.jsx` | Done |
| Sahaay UI + FAQs + chat | `src/App.jsx`, `App.css` | Done |
| Holiday theme | `index.css`, banner in `App.jsx` | Done |
| Supabase client | `src/supabase.js` | Done |
| Chat → `chat_events` | `logChatEvent` from `App.jsx` | Done |
| Feedback → `classmate_feedback` | `src/Feedback.jsx` | Done |
| GitHub source | `Anjani1796/ai-course-demo-2` | Done |
| Vercel CI/CD | auto-deploy on `main` | Done |
| Vercel `VITE_*` secrets | Dashboard env + redeploy | Set on your Vercel project |

---

## Related course notes

- Early build narrative (no DB yet): [`BUILD_GUIDE.md`](./BUILD_GUIDE.md)
- Fuller Sahaay variant with TypeScript + Netlify configs also exists in course practice folders; this repo is the **Vite JS holiday demo** wired to Supabase and Vercel.

---

## Quick recap

1. **Created** with Vite React scaffold  
2. **Built** Sahaay FAQs + canned chat UI  
3. **Styled** for Christmas / New Year  
4. **Integrated** Supabase for chat logs + classmate feedback  
5. **Deployed** via GitHub → Vercel continuous deployment  

That is the full creation and integration story for **ai-course-demo-2 / Sahaay**.
