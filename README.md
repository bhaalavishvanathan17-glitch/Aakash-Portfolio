# Aakash S — Data Analyst Portfolio

A dark-themed, Obsidian Black & Neon-Orange glassmorphism portfolio website for **Aakash S** (`Data Analyst | Power BI & Tableau | Python & SQL`), featuring interactive data analytics visualizations, a live GitHub repository explorer, an interactive developer terminal, a smart resume center, an interactive career timeline, and an AI portfolio assistant.

---

## Implemented Features

### Core Portfolio & Design System
- **Obsidian Black & Neon-Orange Theme**: Dark gradient canvas (`#090706`) with neon-orange accents (`#ff8c24`, `#ffb347`), `Plus Jakarta Sans` & `Playfair Display` typography, and frosted glassmorphism panels (`backdrop-filter: blur(11px)`).
- **Animated Ambient Backdrop (`#ambient-bg`)**: Custom HTML5 Canvas 2D rendering diagonal neon beams with traveling light pulses, geometric circuit lines, shimmering dash markers, drifting glows, halftone dot matrices, and 48 twinkling ember particles (`prefers-reduced-motion` and tab-visibility aware).
- **Hero, About Me, Projects & Contact**: Preserves Aakash's portraits (`Neon Orange Courtroom Portrait.png` and CV photo `aakash-cv-portrait.png`), CV metrics, 6 Technical Specialties cards, 3 Power BI dashboard showcases, availability banner, and interactive contact form.
- **Responsive Navigation**: Desktop navigation bar (`Home`, `Projects`, `Data Playground`, `Skills`, `Journey`, `GitHub`, `Contact`) plus a mobile drawer menu for tablet/mobile viewports down to `320px`.

### 7 Upgraded Interactive Features
1. **Explore Data Playground (`#playground`, `js/playground.js`)**:
   - Powered by **Chart.js** with dynamic KPI cards, multi-dimension filters, hover tooltips, Reset Filters, chart explanations, and a Full-Screen Chart viewing modal.
   - **FIFA 2022 Analytics**: Loads directly from `Projects/Fifa-dashboard-main/FIFA - 2022.csv` (32 teams) with Tournament Stage, Minimum Points, and Country Focus filters, Bar, Doughnut, and Radar charts.
   - **Health Insurance Analytics**: Loads directly from `Projects/Health-dashboard-main/health insurance.csv` (250 plans) with State, Metal Level, Tobacco Use, and Age Bracket filters, Bar, Pie, and Line charts.
   - **Manufacturing / Drill Throw Analysis (Sample Demonstration)**: Explicitly labeled as an illustrative sample demonstration (since raw CSV is not included in `Projects/Drill-Analysis-dashboard-main/`) with Month range date filters (`January`–`December`), Machine ID, and Product Type filters.
2. **Aakash AI Assistant (`js/assistant.js` + `server.js`)**:
   - Floating bottom-right glassmorphism chatbot with neon-orange trigger, open/close animation, typing indicator, welcome message, 7 suggested question chips, and Clear Conversation button.
   - Calls `POST /api/chat` on the optional Node.js backend (`backend/server.js`) for configurable server-side LLM responses (`openai`, `gemini`, `anthropic`, or `custom` OpenAI-compatible endpoint).
   - Automatically falls back to a verified local portfolio knowledge base (`PortfolioData.answerQuestion`) when `AI_API_KEY` is unset or when deployed statically without a backend.
3. **Interactive Developer Terminal (`#terminal`, `js/terminal.js`)**:
   - Monospace neon-green & orange terminal supporting `help`, `about`, `skills`, `projects`, `education`, `certifications`, `internships`, `resume`, `contact`, `github`, `clear`, and `whoami`.
   - Includes typing animation, blinking cursor, `Enter` execution, `ArrowUp`/`ArrowDown` command history, `Tab` autocomplete, invalid command handling, and clickable suggested command chips.
4. **Live GitHub Integration (`#github`, `js/github-live.js`)**:
   - Fetches live public repositories from the GitHub REST API (`https://api.github.com/users/{username}/repos?sort=updated`), supporting both `@Akaashviz` and `@bhaalavishvanathan17-glitch`.
   - Displays repository name, description, primary language badge, stars, forks, last updated date, repository link, 5-minute `localStorage` caching, loading skeletons, Refresh button, empty state, and graceful fallback.
5. **Smart Resume Center (`#resume`, `js/timeline-resume.js`)**:
   - Interactive glassmorphism card previewing `AAKASH_S_Profile (2).pdf`.
   - Supports **View Resume** (responsive embedded PDF modal with mobile open-in-tab fallback), **Download PDF**, **Print Resume**, **Contact**, and **LinkedIn**.
6. **Interactive Career Timeline — "My Journey So Far" (`#journey`, `js/timeline-resume.js`)**:
   - Interactive accordion timeline inside Education & Certifications with 7 milestones (`SSLC 2018–2019`, `Diploma 2021–2024`, `B.Tech AI & Data Science 2024–2027`, `NextGen Solution Internship`, `Dvein Innovation Pvt Ltd Internship`, `Technical Certifications & Training`, and `Completed Analytics Projects`).
   - Scroll-animated glowing progress line, technology chips, and clickable certificate preview cards/modal.
7. **Interactive Skills Radar — "Technical Skills & Expertise" (`#skills`, `js/skills-radar.js`)**:
   - Chart.js radar visualization across 8 categories (`Python`, `SQL`, `Power BI`, `Tableau`, `Microsoft Excel`, `Data Analysis`, `Data Visualization`, `Data Cleaning`), clearly labeled as **Self-Assessed Skill Levels**.
   - Clicking any radar point or category pill displays the category's tools and description.

---

## Tech Stack

- **Frontend**: HTML5, CSS3 (Custom Properties, Grid/Flexbox, Glassmorphism), Vanilla JavaScript (ES6+), [Chart.js 4.4.3](https://www.chartjs.org/) (CDN)
- **Backend (Optional / For Live LLM Chat)**: Zero-dependency Node.js (`>=18.0.0`) HTTP server (`server.js`) using built-in `http`, `fs`, `path`, and `fetch`
- **Typography**: Google Fonts (`Plus Jakarta Sans` & `Playfair Display`)

---

## Project Structure

```text
.
├── index.html                                   # Main portfolio markup, sections & modals
├── styles.css                                   # Theme variables, components & responsive breakpoints
├── script.js                                    # Ambient canvas, scroll reveals, contact form & mobile nav
├── backend/
│   └── server.js                                # Zero-dependency Node.js static + /api/chat server
├── package.json                                 # Node project manifest ("npm start")
├── .env.example                                 # Environment variable template for AI backend
├── .gitignore                                   # Excludes .env and local artifacts
├── js/
│   ├── portfolio-data.js                        # Verified CV data, radar categories, timeline & local FAQ
│   ├── playground.js                            # Data Playground CSV parsing & Chart.js dashboards
│   ├── skills-radar.js                          # Interactive Skills Radar Chart.js module
│   ├── timeline-resume.js                       # Career Timeline, Certificate Modal & Resume Center
│   ├── github-live.js                           # Live GitHub REST API integration & cache
│   ├── terminal.js                              # Interactive Developer Terminal
│   └── assistant.js                             # Floating Aakash AI Assistant widget
├── Neon Orange Courtroom Portrait.png           # Hero portrait
├── aakash-cv-portrait.png                       # Availability banner portrait (extracted from CV)
├── AAKASH_S_Profile (2).pdf                     # Official CV PDF
├── Projects/
│   ├── Drill-Analysis-dashboard-main/           # Drill Throw Analysis preview & README
│   ├── Fifa-dashboard-main/                     # FIFA 2022 Power BI (.pbix), CSV, preview & README
│   └── Health-dashboard-main/                   # Health Insurance Power BI (.pbix), CSV, preview & README
└── README.md
```

---

## API & Environment Variable Configuration

The Node backend (`server.js`) reads environment variables from the shell or an optional `.env` file (see `.env.example`):

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | No | `8000` | Port for the HTTP + API server |
| `AI_PROVIDER` | No | `openai` | `openai`, `gemini`, `anthropic`, or `custom` |
| `AI_API_KEY` | No | `""` | Server-side API key; never exposed to browser JS. If empty, `/api/chat` runs in verified local knowledge-base fallback mode |
| `AI_MODEL` | No | Provider default | e.g. `gpt-4o-mini`, `gemini-2.0-flash`, `claude-3-5-haiku-latest` |
| `AI_BASE_URL` | No | Provider default | Optional custom OpenAI-compatible base URL |

Setup:

```bash
cp .env.example .env
# Edit .env and set AI_API_KEY (optional)
```

---

## Local Development

### Option 1: Full-Stack Mode (Node.js + `/api/chat` AI Endpoint)

```bash
node backend/server.js
# or: PORT=8001 node backend/server.js
```

Open `http://localhost:8000` (or the configured `PORT`).

### Option 2: Static-Only Mode (No AI API Key Needed)

```bash
python3 -m http.server 8000
```

In static-only mode, all 7 features work completely, and the AI Assistant automatically uses the built-in verified portfolio knowledge base.

---

## Deployment

- **Static Hosting (GitHub Pages, Netlify, Vercel Static, Cloudflare Pages)**: Deploy the repository root directly. All frontend features including the Data Playground CSVs, Skills Radar, Terminal, Live GitHub Integration, Smart Resume Center, Career Timeline, and Knowledge-Base AI Assistant work out of the box without a backend.
- **Full-Stack Hosting (Render, Railway, Fly.io, VPS)**: Run `npm start` (`node server.js`) and set `AI_PROVIDER`, `AI_API_KEY`, and `AI_MODEL` in your host's environment variables.

---

## Known Limitations

- **Drill Throw Analysis Raw CSV**: `Projects/Drill-Analysis-dashboard-main/` includes the dashboard preview and README but no raw CSV file, so the Drill Throw Analysis view in the Data Playground uses a clearly labeled **Sample Demonstration** dataset.
- **GitHub Public API Rate Limits**: Unauthenticated requests to `api.github.com` are rate-limited by GitHub per IP (60 requests/hour). Responses are cached for 5 minutes in `localStorage` and fall back gracefully to direct profile links if rate-limited.
- **PDF Inline Preview on Mobile Browsers**: Some mobile browsers restrict inline `<iframe>` PDF rendering; the Resume modal includes direct **Open Tab** and **Download** buttons as a fallback.
