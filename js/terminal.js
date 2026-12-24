(() => {
  const COMMANDS = [
    "help",
    "about",
    "skills",
    "projects",
    "education",
    "certifications",
    "internships",
    "resume",
    "contact",
    "github",
    "clear",
    "whoami",
  ];

  function initTerminal() {
    const outputEl = document.getElementById("terminal-output");
    const inputEl = document.getElementById("terminal-input");
    const formEl = document.getElementById("terminal-form");
    const suggestionBtns = document.querySelectorAll("[data-term-cmd]");

    if (!outputEl || !inputEl || !formEl) return;

    const history = [];
    let historyIdx = -1;
    let typingTimer = 0;

    function scrollToBottom() {
      outputEl.scrollTop = outputEl.scrollHeight;
    }

    function appendPromptLine(cmd) {
      const line = document.createElement("div");
      line.className = "term-line term-cmd-echo";
      line.innerHTML = `<span class="term-prompt">aakash@portfolio:~$</span> <span class="term-cmd-text"></span>`;
      line.querySelector(".term-cmd-text").textContent = cmd;
      outputEl.appendChild(line);
      scrollToBottom();
    }

    function typeLines(lines, actionLinks = []) {
      if (typingTimer) clearTimeout(typingTimer);

      const block = document.createElement("div");
      block.className = "term-response";
      outputEl.appendChild(block);

      const prefersReduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        block.innerHTML = lines.map((l) => `<div class="term-line">${l}</div>`).join("");
        appendActions(block, actionLinks);
        scrollToBottom();
        return;
      }

      let idx = 0;
      function step() {
        if (idx < lines.length) {
          const row = document.createElement("div");
          row.className = "term-line";
          row.innerHTML = lines[idx];
          block.appendChild(row);
          idx++;
          scrollToBottom();
          typingTimer = setTimeout(step, 26);
        } else {
          appendActions(block, actionLinks);
          scrollToBottom();
        }
      }
      step();
    }

    function appendActions(parent, links) {
      if (!links || !links.length) return;
      const row = document.createElement("div");
      row.className = "term-actions";
      links.forEach((item) => {
        if (item.type === "button") {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "term-action-btn";
          b.textContent = item.label;
          b.addEventListener("click", item.onClick);
          row.appendChild(b);
        } else {
          const a = document.createElement("a");
          a.className = "term-action-btn";
          a.href = item.href;
          a.textContent = item.label;
          if (item.download) a.setAttribute("download", item.download);
          if (item.external) {
            a.target = "_blank";
            a.rel = "noreferrer";
          }
          row.appendChild(a);
        }
      });
      parent.appendChild(row);
    }

    function runCommand(rawCmd) {
      const cmd = rawCmd.trim().toLowerCase();
      if (!cmd) return;

      history.unshift(cmd);
      historyIdx = -1;
      appendPromptLine(cmd);

      switch (cmd) {
        case "help":
          typeLines([
            `<span class="term-accent">Available Portfolio Commands:</span>`,
            `  <span class="term-hl">about</span>           — Professional introduction & career objective`,
            `  <span class="term-hl">skills</span>          — Technical skills grouped by category`,
            `  <span class="term-hl">projects</span>        — Power BI & Python/SQL portfolio projects`,
            `  <span class="term-hl">education</span>       — Academic timeline (SSLC, Diploma, B.Tech)`,
            `  <span class="term-hl">certifications</span>  — Data Analytics courses & certifications`,
            `  <span class="term-hl">internships</span>     — Completed Data Analytics internships`,
            `  <span class="term-hl">resume</span>          — View or download official CV PDF`,
            `  <span class="term-hl">contact</span>         — Email, phone, location & GitHub`,
            `  <span class="term-hl">github</span>          — Open Aakash's GitHub profile`,
            `  <span class="term-hl">whoami</span>          — Visitor greeting`,
            `  <span class="term-hl">clear</span>           — Clear terminal output`,
          ]);
          break;

        case "about":
          typeLines([
            `<span class="term-accent">AAKASH S — DATA ANALYST</span>`,
            `Location : Karaikal, Puducherry, India`,
            `Degree   : B.Tech Artificial Intelligence & Data Science (2024–2027, 8.1 CGPA)`,
            `Objective: Develop effective dashboards, reports, and business intelligence`,
            `           solutions using Power BI and Tableau for improved monitoring & decisions.`,
            `Languages: Tamil (Fluent), Kannada (Native/Fluent), English (Fluent)`,
          ]);
          break;

        case "skills":
          typeLines([
            `<span class="term-accent">TECHNICAL SKILLS</span>`,
            `[Programming]   Python (Pandas, NumPy, Matplotlib), Java (basic)`,
            `[Data Cleaning] isnull, fillna, dropna, drop_duplicates, astype, str, np.where, rename, replace`,
            `[Databases]     SQL — MySQL (queries, joins, aggregations, subqueries)`,
            `[Spreadsheets]  MS Excel (VLOOKUP, Pivot Tables, Charts)`,
            `[Visualization] Power BI, Tableau, Matplotlib`,
            `[Version Ctrl]  Git, GitHub`,
          ]);
          break;

        case "projects":
          typeLines(
            [
              `<span class="term-accent">PORTFOLIO PROJECTS</span>`,
              `1. <span class="term-hl">Drill Throw Analysis Dashboard</span> (Power BI) — Quality, rejection & downtime analytics`,
              `2. <span class="term-hl">FIFA 2022 Dashboard</span> (Power BI) — World Cup team performance & country drill-down`,
              `3. <span class="term-hl">Health Insurance Dashboard</span> (Power BI) — Premiums, deductibles & rating areas`,
              `4. <span class="term-hl">Sales Data Analysis</span> (Python, Pandas, NumPy, Matplotlib, Excel)`,
              `5. <span class="term-hl">Student Performance Analysis</span> (Python, Pandas, MySQL, Matplotlib)`,
              `6. <span class="term-hl">Student Management System</span> (Python, MySQL, HTML, CSS)`,
            ],
            [{ label: "Jump to Data Playground →", href: "#playground" }]
          );
          break;

        case "education":
          typeLines([
            `<span class="term-accent">EDUCATION</span>`,
            `• 2024–2027 | B.Tech AI & Data Science — Dhanalakshmi Srinivasan Engineering College (A) | 8.1 CGPA`,
            `• 2021–2024 | Diploma — Don Bosco Polytechnic College | 87%`,
            `• 2018–2019 | SSLC — St Mary's Higher Secondary School | 81%`,
          ]);
          break;

        case "certifications":
          typeLines([
            `<span class="term-accent">COURSES & CERTIFICATIONS</span>`,
            `• NextGen Solution — Data Analytics (Excel, SQL, Tableau, Power BI, Python)`,
            `• Dvein Innovation Pvt Ltd — Data Analytics (Excel, SQL, Tableau, Power BI, Python)`,
          ]);
          break;

        case "internships":
          typeLines([
            `<span class="term-accent">INTERNSHIP EXPERIENCE</span>`,
            `1. <span class="term-hl">NextGen Solution</span> — Data Analytics Internship`,
            `   Worked on real-world datasets using Python & Excel; built business dashboards/reports.`,
            `2. <span class="term-hl">Dvein Innovation Pvt Ltd</span> — Data Analytics Internship`,
            `   Worked on real-world datasets using Python & Excel; built business dashboards/reports.`,
          ]);
          break;

        case "resume":
          typeLines(
            [
              `<span class="term-accent">RESUME CENTER</span>`,
              `File: AAKASH_S_Profile (2).pdf (Original CV PDF)`,
              `Choose an action below:`,
            ],
            [
              {
                type: "button",
                label: "View Resume Modal",
                onClick: () => document.querySelector("[data-open-resume]")?.click(),
              },
              {
                label: "Download PDF",
                href: "AAKASH_S_Profile%20(2).pdf",
                download: "AAKASH_S_Resume.pdf",
              },
            ]
          );
          break;

        case "contact":
          typeLines([
            `<span class="term-accent">CONTACT DETAILS</span>`,
            `Email   : aakashoctober@gmail.com`,
            `Phone   : +91 63748 82974`,
            `Location: Karaikal, Puducherry`,
            `GitHub  : https://github.com/Akaashviz & https://github.com/Aakashoctober`,
          ]);
          break;

        case "github":
          window.open("https://github.com/Akaashviz?tab=repositories", "_blank", "noopener");
          typeLines(
            [
              `<span class="term-accent">Opening GitHub profile...</span>`,
              `Primary Repositories: https://github.com/Akaashviz?tab=repositories`,
              `CV Handle           : https://github.com/Aakashoctober`,
            ],
            [
              {
                label: "Open @Akaashviz ↗",
                href: "https://github.com/Akaashviz?tab=repositories",
                external: true,
              },
            ]
          );
          break;

        case "whoami":
          typeLines([
            `Hello, Visitor! You are exploring <span class="term-hl">Aakash S</span>'s interactive Data Analyst Portfolio.`,
            `Type <span class="term-accent">help</span> to inspect skills, dashboards, internships, or resume.`,
          ]);
          break;

        case "clear":
          outputEl.innerHTML = "";
          break;

        default:
          typeLines([
            `<span class="term-error">Command not found: "${cmd.replace(/</g, "&lt;")}"</span>`,
            `Type <span class="term-accent">help</span> to see supported commands.`,
          ]);
          break;
      }
    }

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = "";
      runCommand(val);
    });

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIdx + 1 < history.length) {
          historyIdx++;
          inputEl.value = history[historyIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIdx > 0) {
          historyIdx--;
          inputEl.value = history[historyIdx];
        } else {
          historyIdx = -1;
          inputEl.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const prefix = inputEl.value.trim().toLowerCase();
        if (!prefix) return;
        const match = COMMANDS.find((c) => c.startsWith(prefix));
        if (match) inputEl.value = match;
      }
    });

    suggestionBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        runCommand(btn.dataset.termCmd);
        inputEl.focus();
      });
    });

    // Welcome banner on initial load
    typeLines([
      `<span class="term-accent">Welcome to Aakash S — Developer & Analytics Terminal v2.0</span>`,
      `Type <span class="term-hl">help</span> or click any suggested command below to inspect portfolio data.`,
    ]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTerminal);
  } else {
    initTerminal();
  }
})();
