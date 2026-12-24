const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.join(__dirname, "..");

function loadEnvFile() {
  const envPath = path.join(ROOT_DIR, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.PORT) || 8000;
const AI_PROVIDER = (process.env.AI_PROVIDER || "openai").toLowerCase();
const AI_API_KEY = (process.env.AI_API_KEY || "").trim();
const AI_MODEL = (process.env.AI_MODEL || "").trim();
const AI_BASE_URL = (process.env.AI_BASE_URL || "").trim();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".md": "text/markdown; charset=utf-8",
  ".ico": "image/x-icon",
};

const PORTFOLIO_SYSTEM_PROMPT = `You are "Aakash AI Assistant", the official portfolio assistant for Aakash S.
Answer visitor and recruiter questions concisely, accurately, and strictly based ONLY on the verified facts below.
Never invent qualifications, dates, companies, metrics, project outcomes, or personal details not listed here. If asked something outside this data, clearly state that it is not listed in Aakash's portfolio or CV.

VERIFIED PROFILE:
- Name: Aakash S
- Role: Data Analyst (Power BI & Tableau | Python & SQL)
- Location: Karaikal, Puducherry, India
- Phone: +91 63748 82974
- Email: aakashoctober@gmail.com
- GitHub: Aakashoctober (CV) & Akaashviz (Power BI dashboard repositories)
- Career Objective: Develop effective dashboards, reports, and business intelligence solutions using tools such as Power BI and Tableau for improved monitoring, analysis, and decision-making.
- Languages Known: Tamil (Fluent), Kannada (Native/Fluent), English (Fluent - written & spoken).

EDUCATION:
- B.Tech in Artificial Intelligence and Data Science (2024–2027) — Dhanalakshmi Srinivasan Engineering College (A), Perambalur — 8.1 CGPA.
- Diploma (2021–2024) — Don Bosco Polytechnic College — 87%.
- SSLC (2018–2019) — St Mary's Higher Secondary School — 81%.

INTERNSHIPS & CERTIFICATIONS:
- NextGen Solution — Data Analytics Internship: Worked on real-world datasets using Python and Excel; built dashboards and reports to support business decisions. Course/Certification: Data Analytics (Excel, SQL, Tableau, Power BI, Python).
- Dvein Innovation Pvt Ltd — Data Analytics Internship: Worked on real-world datasets using Python and Excel; built dashboards and reports to support business decisions. Course/Certification: Data Analytics (Excel, SQL, Tableau, Power BI, Python).

TECHNICAL SKILLS:
- Programming Languages: Python (pandas, numpy, matplotlib), Java (basic)
- Data Cleaning & Analysis: isnull, fillna, dropna, drop_duplicates, astype, str methods, np.where, rename, replace
- Database: SQL — MySQL (queries, joins, aggregations, subqueries)
- Spreadsheet Tools: MS Excel — VLOOKUP, Pivot Tables, Charts
- Visualization Tools: Power BI, Tableau, Matplotlib
- Version Control: Git, GitHub
- Soft Skills: Critical thinking and logical problem solving, analytical thinking, data-driven decision-making, team collaboration and communication.

PROJECTS:
1. Drill Throw Analysis Dashboard (Power BI): Interactive Power BI dashboard monitoring manufacturing production quality and machine performance — rejection rates by batch, machine failure rate, downtime by machine, quality by product type, temperature vs vibration, and monthly energy consumption.
2. FIFA 2022 Dashboard (Power BI): Interactive Power BI dashboard for FIFA 2022 World Cup team statistics — team selector, games played, wins/losses/draws, goals for/against, points, and win rate by position.
3. Health Insurance Dashboard (Power BI): Interactive Power BI dashboard exploring health insurance plan data — plan filter, monthly premiums, deductibles, out-of-pocket maximums, and rating area distribution by county and state.
4. Sales Data Analysis (Python, Pandas, NumPy, Matplotlib, MS Excel): Loaded raw CSV sales data, cleaned nulls/duplicates/dtypes, created derived columns with np.where, analyzed trends by region/month/category, and built bar/line/pie charts.
5. Student Performance Analysis (Python, Pandas, MySQL, Matplotlib): Queried MySQL score data, standardized columns, computed average/median/grade distribution, visualized trends, and exported cleaned data to Excel.
6. Student Management System (Python, MySQL, HTML, CSS): Responsive web application for adding, updating, and deleting student records.

RESUME:
Visitors can view, download, or print Aakash's original resume PDF ("AAKASH_S_Profile (2).pdf") directly in the Smart Resume Center section of the portfolio.`;

function buildLocalFallbackReply(query) {
  const q = String(query || "").toLowerCase();

  if (/(who is|about|introduce|background|objective|summary)/.test(q)) {
    return (
      "Aakash S is a Data Analyst based in Karaikal, Puducherry, currently pursuing a B.Tech in Artificial Intelligence and Data Science (2024–2027, 8.1 CGPA) at Dhanalakshmi Srinivasan Engineering College (A). " +
      "He focuses on building Power BI and Tableau dashboards, SQL queries, and Python data analysis workflows to turn raw datasets into actionable business insights."
    );
  }
  if (/(power bi|dashboard|drill|fifa|health|project)/.test(q)) {
    return (
      "Aakash's featured Power BI and analytics projects include:\n" +
      "• Drill Throw Analysis Dashboard — tracks manufacturing rejection rates, machine failures, downtime, sensor correlations, and energy usage.\n" +
      "• FIFA 2022 Dashboard — explores World Cup team wins, losses, goals, points, and per-country drill-downs.\n" +
      "• Health Insurance Dashboard — analyzes premiums, deductibles, out-of-pocket maximums, and rating areas across states.\n" +
      "• Python/SQL Projects — Sales Data Analysis, Student Performance Analysis, and Student Management System."
    );
  }
  if (/(skill|tech|tool|stack|python|sql|excel|tableau|clean)/.test(q)) {
    return (
      "Aakash's verified technical stack includes:\n" +
      "• Programming: Python (Pandas, NumPy, Matplotlib), Java (basic)\n" +
      "• Data Cleaning: isnull, fillna, dropna, drop_duplicates, astype, str methods, np.where, rename, replace\n" +
      "• Databases: SQL — MySQL (queries, joins, aggregations, subqueries)\n" +
      "• BI & Spreadsheets: Power BI, Tableau, MS Excel (VLOOKUP, Pivot Tables, Charts)\n" +
      "• Version Control: Git & GitHub"
    );
  }
  if (/(intern|experience|work|nextgen|dvein|certif|course)/.test(q)) {
    return (
      "Aakash has completed Data Analytics internships and certifications at:\n" +
      "1. NextGen Solution — worked on real-world datasets using Python and Excel, built business dashboards/reports, and completed Data Analytics training (Excel, SQL, Tableau, Power BI, Python).\n" +
      "2. Dvein Innovation Pvt Ltd — worked on real-world datasets using Python and Excel, built business dashboards/reports, and completed Data Analytics training (Excel, SQL, Tableau, Power BI, Python)."
    );
  }
  if (/(edu|college|school|degree|cgpa|diploma|sslc|study)/.test(q)) {
    return (
      "Aakash's academic background:\n" +
      "• B.Tech – Artificial Intelligence & Data Science (2024–2027), Dhanalakshmi Srinivasan Engineering College (A) — 8.1 CGPA\n" +
      "• Diploma (2021–2024), Don Bosco Polytechnic College — 87%\n" +
      "• SSLC (2018–2019), St Mary's Higher Secondary School — 81%"
    );
  }
  if (/(resume|cv|download|pdf|print)/.test(q)) {
    return (
      "You can view, download, or print Aakash's official CV PDF directly in the Smart Resume Center section (#resume) on this page."
    );
  }
  if (/(contact|email|phone|reach|hire|location|github)/.test(q)) {
    return (
      "You can reach Aakash S via:\n" +
      "• Email: aakashoctober@gmail.com\n" +
      "• Phone: +91 63748 82974\n" +
      "• Location: Karaikal, Puducherry\n" +
      "• GitHub: github.com/Akaashviz & github.com/Aakashoctober"
    );
  }

  return (
    "I can answer questions about Aakash S's profile, technical skills (Python, SQL, Power BI, Tableau, Excel), Power BI dashboard projects, internships at NextGen Solution & Dvein Innovation Pvt Ltd, education, resume PDF, or contact details. Try asking one of the suggested questions!"
  );
}

async function callConfiguredLLM(messages) {
  const cleanMessages = messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));

  if (AI_PROVIDER === "gemini") {
    const model = AI_MODEL || "gemini-2.0-flash";
    const endpoint =
      AI_BASE_URL ||
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(AI_API_KEY)}`;

    const contents = cleanMessages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: PORTFOLIO_SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.3, maxOutputTokens: 450 },
      }),
    });

    if (!res.ok) {
      throw new Error(`Gemini API responded with ${res.status}`);
    }
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty response from Gemini API");
    return text.trim();
  }

  if (AI_PROVIDER === "anthropic") {
    const model = AI_MODEL || "claude-3-5-haiku-latest";
    const endpoint = AI_BASE_URL || "https://api.anthropic.com/v1/messages";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": AI_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 450,
        temperature: 0.3,
        system: PORTFOLIO_SYSTEM_PROMPT,
        messages: cleanMessages,
      }),
    });

    if (!res.ok) {
      throw new Error(`Anthropic API responded with ${res.status}`);
    }
    const data = await res.json();
    const text = data?.content?.[0]?.text;
    if (!text) throw new Error("Empty response from Anthropic API");
    return text.trim();
  }

  // Default: OpenAI or OpenAI-compatible provider
  const model = AI_MODEL || "gpt-4o-mini";
  const baseUrl = (AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const endpoint = `${baseUrl}/chat/completions`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${AI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: 450,
      messages: [
        { role: "system", content: PORTFOLIO_SYSTEM_PROMPT },
        ...cleanMessages,
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`LLM API responded with ${res.status}`);
  }
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty response from LLM API");
  return text.trim();
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, limitBytes = 32768) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > limitBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const safeRelative = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  let targetPath = path.join(ROOT_DIR, safeRelative === "/" ? "index.html" : safeRelative);

  if (!targetPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(targetPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(targetPath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const reqPath = (req.url || "/").split("?")[0];

  if (reqPath === "/api/health" && req.method === "GET") {
    sendJson(res, 200, {
      ok: true,
      aiConfigured: Boolean(AI_API_KEY),
      provider: AI_API_KEY ? AI_PROVIDER : "local-fallback",
    });
    return;
  }

  if (reqPath === "/api/chat" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const latestUserMsg = [...messages].reverse().find((m) => m?.role === "user")?.content || "";

      if (!latestUserMsg.trim()) {
        sendJson(res, 400, { error: "Message content is required." });
        return;
      }

      if (!AI_API_KEY) {
        sendJson(res, 200, {
          reply: buildLocalFallbackReply(latestUserMsg),
          mode: "local-fallback",
        });
        return;
      }

      try {
        const reply = await callConfiguredLLM(messages);
        sendJson(res, 200, {
          reply,
          mode: "llm",
          provider: AI_PROVIDER,
        });
      } catch (llmErr) {
        console.error("LLM error, falling back to local knowledge base:", llmErr.message);
        sendJson(res, 200, {
          reply: buildLocalFallbackReply(latestUserMsg),
          mode: "local-fallback",
          warning: "Upstream AI provider unavailable; served from verified local portfolio knowledge base.",
        });
      }
    } catch (err) {
      sendJson(res, 400, { error: err.message || "Bad request" });
    }
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    res.end("Method Not Allowed");
    return;
  }

  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(
    `Portfolio server listening on http://localhost:${PORT} (AI mode: ${AI_API_KEY ? AI_PROVIDER : "local-fallback"})`
  );
});
