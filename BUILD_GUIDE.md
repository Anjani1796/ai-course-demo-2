# Sahaay — Step-by-Step Build Guide

A plain-English walkthrough of how we built **Sahaay**, a small customer-support demo website.  
No live AI, no login, no database — fictional **demo data** only.

---

## What you will have at the end

| Piece | What it does |
| --- | --- |
| Home page | Brand name, short intro, clean layout |
| FAQ cards | Three sample questions and answers |
| Chat area | Messages that look like a support chat |
| Message input | Type a question and get a canned demo reply |
| Demo label | A visible **demo data** badge so learners know nothing is live |

---

## Before you start

You need:

1. **Node.js** installed (includes `npm`)
2. A terminal (Terminal on Mac, or the one inside Cursor)
3. An empty place for the project (we used `ai-course-demo-1`)

Check Node is installed:

```bash
node -v
npm -v
```

If both print a version number, you are ready.

---

## Step 1 — Create the project folder

```bash
mkdir ai-course-demo-1
cd ai-course-demo-1
```

**Why:** Keeps all Sahaay files in one place with a clear project name.

---

## Step 2 — Scaffold React + Vite

Vite is a tool that starts a React website quickly.

```bash
npm create vite@latest . -- --template react
```

Then install the packages the project needs:

```bash
npm install
```

**What this creates (important parts):**

```text
ai-course-demo-1/
├── index.html          ← the browser page shell
├── package.json        ← project name + scripts
├── src/
│   ├── main.jsx        ← starts React
│   ├── App.jsx         ← your main screen (we edit this)
│   ├── App.css         ← styles for the app
│   └── index.css       ← global page styles
└── node_modules/       ← installed libraries (do not edit)
```

---

## Step 3 — Run the starter site

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).  
You should see the default Vite + React starter page. That proves the setup works.

Stop later with `Ctrl + C` in the terminal when you are done viewing.

---

## Step 4 — Plan the Sahaay screen (before coding)

We kept the product small on purpose:

1. **Header** — logo letter, name “Sahaay”, and a **demo data** badge  
2. **Intro** — one short “how can we help” section  
3. **FAQs** — three cards with fictional Q&A  
4. **Chat** — message list + input + Send button (canned replies only)  
5. **Footer** — project name reminder  

**Rules we followed:**

- Use fictional data only  
- No live AI calls  
- No authentication  
- No database  
- No real credentials  

---

## Step 5 — Rename the browser tab

Open `index.html` and set the title:

```html
<title>Sahaay — Customer Support Demo</title>
```

**Why:** Learners see the product name in the tab, not the generic Vite name.

---

## Step 6 — Add global look and feel

Edit `src/index.css` for page-wide colors and fonts:

- Soft green/teal background (support / “help” feel)  
- Dark text for readability  
- Accent color for buttons and the brand mark  

This file styles the whole page; `App.css` styles the Sahaay pieces.

---

## Step 7 — Build the home page layout in `App.jsx`

Replace the starter counter demo with Sahaay content.

### 7a. Sample FAQ data

Create a small list of three FAQs at the top of the file, for example:

- How do I track my order?  
- What is your return window?  
- How can I change my delivery address?  

Each item has an `id`, `question`, and `answer`. All text is fictional.

### 7b. Starter chat message

Add one bot message so the chat is not empty when the page loads, e.g.:

> Hi! I am Sahaay, your demo support assistant…

### 7c. Canned reply helper

Write a tiny function that looks at keywords in the user’s message (`return`, `order`, `track`, `shipping`) and returns a fixed demo sentence.  
If nothing matches, return a polite “I only answer common support questions in this demo” message.

**Why canned replies?** The classroom prompt said: no live AI yet. Keyword replies teach the chat UI without calling an API.

### 7d. React state for chat

Use `useState` for:

- `messages` — the list of chat bubbles  
- `input` — whatever is typed in the box  

On Send:

1. Ignore empty input  
2. Add a “You” message  
3. Add a “Sahaay” reply from the canned helper  
4. Clear the input  

### 7e. Page structure (JSX)

Render, in order:

1. Header with brand + **demo data** badge  
2. Intro section  
3. FAQ grid (map over the three cards)  
4. Chat window + form (input + Send)  
5. Footer  

Put a second smaller **demo data** badge in the chat header so the label is easy to notice.

---

## Step 8 — Style the product in `App.css`

Style each piece so the page feels like one product:

| Class area | Purpose |
| --- | --- |
| `.header` / `.brand` | Sticky top bar with logo mark |
| `.demo-badge` | Yellow “demo data” label |
| `.faq-grid` / `.faq-card` | Three cards in a row (stack on mobile) |
| `.chat-window` / `.bubble` | Scrollable chat; user vs bot bubbles |
| `.chat-form` | Input + Send button side by side |

Also add a simple mobile rule so FAQs become one column on narrow screens.

---

## Step 9 — Check the build

With the app looking right in the browser, confirm it also builds for production:

```bash
npm run build
```

If this finishes without errors, the project is in good shape.

---

## Step 10 — Try the demo like a user

1. Run `npm run dev` again if it is not running  
2. Read the three FAQ cards  
3. Notice the **demo data** badges  
4. Type messages such as:
   - `track my order`
   - `return policy`
   - `shipping times`
5. Confirm canned replies appear (not a real AI)

---

## Commands cheat sheet

```bash
# create + enter folder
mkdir ai-course-demo-1
cd ai-course-demo-1

# scaffold React + Vite, then install
npm create vite@latest . -- --template react
npm install

# develop locally
npm run dev

# production build check
npm run build
```

---

## What we deliberately did *not* add

| Skipped | Reason |
| --- | --- |
| Live AI / API calls | Classroom scope; canned replies only |
| Login / authentication | Not needed for a first demo |
| Database | All FAQs and replies live in the code |
| Real credentials | Never ask for or store secrets |

---

## File map after the build

```text
ai-course-demo-1/
├── BUILD_GUIDE.md      ← this guide
├── index.html          ← page title: Sahaay
├── package.json
├── src/
│   ├── App.jsx         ← FAQs, chat logic, layout
│   ├── App.css         ← Sahaay component styles
│   ├── index.css       ← global colors / background
│   └── main.jsx        ← React entry point
└── …
```

---

## Next ideas (optional, later lessons)

Only after the basics feel comfortable:

1. Move FAQs into a separate `data.js` file  
2. Add more canned keyword replies  
3. Split Header / FAQ / Chat into small components  
4. Later: connect a real AI API (with a teacher) — still keep a clear demo label  

---

## Quick recap

1. Make folder → scaffold Vite React → install  
2. Plan the small Sahaay screen  
3. Put FAQs + chat + **demo data** into `App.jsx`  
4. Style with `index.css` and `App.css`  
5. Run `npm run dev`, try the chat, run `npm run build`  

That is the full product build for **ai-course-demo-1 / Sahaay**.
