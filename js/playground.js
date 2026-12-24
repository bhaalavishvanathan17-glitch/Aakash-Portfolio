(() => {
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Illustrative sample dataset modeled on the Drill Throw Analysis Power BI structure
  // (clearly labeled in the UI as a Sample Demonstration because raw CSV is not in /Projects).
  const DRILL_SAMPLE_DATA = [
    { monthIdx: 0, month: "January", machine: "M016", product: "Product_8", actualQty: 7400000, rejectedQty: 420000, downtimeHrs: 25800, failureRate: 0.22, energy: 2150000 },
    { monthIdx: 1, month: "February", machine: "M033", product: "Product_3", actualQty: 7100000, rejectedQty: 395000, downtimeHrs: 25400, failureRate: 0.21, energy: 2040000 },
    { monthIdx: 2, month: "March", machine: "M021", product: "Product_18", actualQty: 7850000, rejectedQty: 445000, downtimeHrs: 25200, failureRate: 0.21, energy: 2290000 },
    { monthIdx: 3, month: "April", machine: "M023", product: "Product_19", actualQty: 7250000, rejectedQty: 380000, downtimeHrs: 25100, failureRate: 0.20, energy: 1850000 },
    { monthIdx: 4, month: "May", machine: "M027", product: "Product_6", actualQty: 7500000, rejectedQty: 410000, downtimeHrs: 25000, failureRate: 0.20, energy: 1870000 },
    { monthIdx: 5, month: "June", machine: "M037", product: "Product_16", actualQty: 7600000, rejectedQty: 430000, downtimeHrs: 24900, failureRate: 0.20, energy: 2080000 },
    { monthIdx: 6, month: "July", machine: "M040", product: "Product_17", actualQty: 7900000, rejectedQty: 455000, downtimeHrs: 24800, failureRate: 0.20, energy: 2260000 },
    { monthIdx: 7, month: "August", machine: "M012", product: "Product_2", actualQty: 7350000, rejectedQty: 405000, downtimeHrs: 24700, failureRate: 0.19, energy: 2010000 },
    { monthIdx: 8, month: "September", machine: "M001", product: "Product_8", actualQty: 7650000, rejectedQty: 435000, downtimeHrs: 24600, failureRate: 0.19, energy: 2280000 },
    { monthIdx: 9, month: "October", machine: "M016", product: "Product_3", actualQty: 7750000, rejectedQty: 425000, downtimeHrs: 25100, failureRate: 0.21, energy: 2270000 },
    { monthIdx: 10, month: "November", machine: "M033", product: "Product_18", actualQty: 7200000, rejectedQty: 390000, downtimeHrs: 24950, failureRate: 0.20, energy: 1960000 },
    { monthIdx: 11, month: "December", machine: "M021", product: "Product_19", actualQty: 7450000, rejectedQty: 410000, downtimeHrs: 25050, failureRate: 0.20, energy: 2340000 },
  ];

  const COLORS = {
    orange: "#ff8c24",
    amber: "#ffb347",
    deepOrange: "#d95a00",
    cream: "#f5dec0",
    coral: "#ff6347",
    gold: "#ffd166",
    teal: "#38bdf8",
    grid: "rgba(255, 165, 80, 0.12)",
    tick: "#c9bfb5",
  };

  function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/);
    if (lines.length < 2) return [];
    const headers = lines[0].split(",").map((h) => h.trim());
    return lines.slice(1).map((line) => {
      const cols = line.split(",");
      const row = {};
      headers.forEach((h, i) => {
        row[h] = (cols[i] || "").trim();
      });
      return row;
    });
  }

  function formatCompact(num) {
    if (!Number.isFinite(num)) return "0";
    if (Math.abs(num) >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (Math.abs(num) >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return String(Math.round(num * 100) / 100);
  }

  function createPlayground() {
    const root = document.getElementById("data-playground");
    if (!root) return;

    const projectSelect = document.getElementById("pg-project-select");
    const filtersRow = document.getElementById("pg-filters");
    const resetBtn = document.getElementById("pg-reset-btn");
    const sourceBadge = document.getElementById("pg-source-badge");
    const kpiContainer = document.getElementById("pg-kpis");
    const modalEl = document.getElementById("chart-modal");
    const modalTitle = document.getElementById("chart-modal-title");
    const modalDesc = document.getElementById("chart-modal-desc");
    const modalClose = document.getElementById("chart-modal-close");

    const canvasIds = ["pg-chart-1", "pg-chart-2", "pg-chart-3"];
    const titleIds = ["pg-title-1", "pg-title-2", "pg-title-3"];
    const descIds = ["pg-desc-1", "pg-desc-2", "pg-desc-3"];

    const state = {
      project: "fifa",
      fifaData: null,
      healthData: null,
      charts: [null, null, null],
      modalChart: null,
      chartConfigs: [null, null, null],
      filters: {
        fifaStage: "all",
        fifaMinPoints: "0",
        fifaTeam: "all",
        healthState: "all",
        healthMetal: "all",
        healthTobacco: "all",
        healthAge: "all",
        drillMachine: "all",
        drillProduct: "all",
        drillStartMonth: "0",
        drillEndMonth: "11",
      },
    };

    async function ensureDatasets() {
      if (!state.fifaData) {
        try {
          const res = await fetch("Projects/Fifa-dashboard-main/FIFA%20-%202022.csv");
          if (res.ok) {
            const text = await res.text();
            state.fifaData = parseCSV(text).map((r) => ({
              position: Number(r["Position"]),
              team: r["Team"],
              played: Number(r["Games Played"]),
              win: Number(r["Win"]),
              draw: Number(r["Draw"]),
              loss: Number(r["Loss"]),
              gf: Number(r["Goals For"]),
              ga: Number(r["Goals Against"]),
              gd: Number(r["Goal Difference"]),
              points: Number(r["Points"]),
            }));
          }
        } catch (err) {
          console.error("Failed loading FIFA CSV:", err);
        }
      }

      if (!state.healthData) {
        try {
          const res = await fetch("Projects/Health-dashboard-main/health%20insurance.csv");
          if (res.ok) {
            const text = await res.text();
            state.healthData = parseCSV(text).map((r) => ({
              planId: r["plan_id"],
              state: r["state"],
              county: r["county"],
              ratingArea: r["rating_area"],
              issuer: r["issuer_name"],
              metal: r["metal_level"],
              age: Number(r["age"]),
              tobacco: r["tobacco_use"],
              premium: Number(r["monthly_premium"]),
              deductible: Number(r["deductible"]),
              oopMax: Number(r["out_of_pocket_max"]),
            }));
          }
        } catch (err) {
          console.error("Failed loading Health CSV:", err);
        }
      }
    }

    function renderFilterControls() {
      filtersRow.innerHTML = "";
      const f = state.filters;

      if (state.project === "fifa") {
        const teams = (state.fifaData || []).map((d) => d.team).sort();
        filtersRow.appendChild(
          makeSelect("Tournament Stage", "fifaStage", [
            { value: "all", label: "All 32 Teams" },
            { value: "top4", label: "Semifinalists (Top 4)" },
            { value: "top8", label: "Quarterfinalists (Top 8)" },
            { value: "top16", label: "Knockout Stage (Top 16)" },
            { value: "group", label: "Group Stage (17–32)" },
          ], f.fifaStage)
        );
        filtersRow.appendChild(
          makeSelect("Minimum Points", "fifaMinPoints", [
            { value: "0", label: "All Points (0+)" },
            { value: "4", label: "4+ Points" },
            { value: "6", label: "6+ Points" },
            { value: "9", label: "9+ Points" },
            { value: "13", label: "13+ Points" },
          ], f.fifaMinPoints)
        );
        filtersRow.appendChild(
          makeSelect(
            "Country Focus",
            "fifaTeam",
            [{ value: "all", label: "All Filtered Countries" }].concat(
              teams.map((t) => ({ value: t, label: t }))
            ),
            f.fifaTeam
          )
        );
      } else if (state.project === "health") {
        const states = [...new Set((state.healthData || []).map((d) => d.state))].sort();
        const metals = ["Bronze", "Silver", "Gold", "Platinum", "Catastrophic"];
        filtersRow.appendChild(
          makeSelect(
            "State",
            "healthState",
            [{ value: "all", label: "All 15 States" }].concat(
              states.map((s) => ({ value: s, label: s }))
            ),
            f.healthState
          )
        );
        filtersRow.appendChild(
          makeSelect(
            "Metal Level",
            "healthMetal",
            [{ value: "all", label: "All Metal Levels" }].concat(
              metals.map((m) => ({ value: m, label: m }))
            ),
            f.healthMetal
          )
        );
        filtersRow.appendChild(
          makeSelect("Tobacco Use", "healthTobacco", [
            { value: "all", label: "All" },
            { value: "no", label: "Non-Tobacco (no)" },
            { value: "yes", label: "Tobacco (yes)" },
          ], f.healthTobacco)
        );
        filtersRow.appendChild(
          makeSelect("Age Bracket", "healthAge", [
            { value: "all", label: "All Ages (18–64)" },
            { value: "18-30", label: "Young Adult (18–30)" },
            { value: "31-45", label: "Mid Career (31–45)" },
            { value: "46-64", label: "Senior Adult (46–64)" },
          ], f.healthAge)
        );
      } else {
        const machines = [...new Set(DRILL_SAMPLE_DATA.map((d) => d.machine))].sort();
        const products = [...new Set(DRILL_SAMPLE_DATA.map((d) => d.product))].sort();
        filtersRow.appendChild(
          makeSelect(
            "Machine ID",
            "drillMachine",
            [{ value: "all", label: "All Machines" }].concat(
              machines.map((m) => ({ value: m, label: m }))
            ),
            f.drillMachine
          )
        );
        filtersRow.appendChild(
          makeSelect(
            "Product Type",
            "drillProduct",
            [{ value: "all", label: "All Product Types" }].concat(
              products.map((p) => ({ value: p, label: p }))
            ),
            f.drillProduct
          )
        );
        filtersRow.appendChild(
          makeSelect(
            "Start Month (Date)",
            "drillStartMonth",
            MONTHS.map((m, idx) => ({ value: String(idx), label: m })),
            f.drillStartMonth
          )
        );
        filtersRow.appendChild(
          makeSelect(
            "End Month (Date)",
            "drillEndMonth",
            MONTHS.map((m, idx) => ({ value: String(idx), label: m })),
            f.drillEndMonth
          )
        );
      }
    }

    function makeSelect(labelText, filterKey, options, currentVal) {
      const wrap = document.createElement("label");
      wrap.className = "pg-filter-item";
      const span = document.createElement("span");
      span.textContent = labelText;
      const sel = document.createElement("select");
      sel.dataset.filterKey = filterKey;

      for (const opt of options) {
        const o = document.createElement("option");
        o.value = opt.value;
        o.textContent = opt.label;
        if (opt.value === currentVal) o.selected = true;
        sel.appendChild(o);
      }

      sel.addEventListener("change", (e) => {
        state.filters[filterKey] = e.target.value;
        if (
          filterKey === "drillStartMonth" &&
          Number(state.filters.drillStartMonth) > Number(state.filters.drillEndMonth)
        ) {
          state.filters.drillEndMonth = state.filters.drillStartMonth;
          renderFilterControls();
        } else if (
          filterKey === "drillEndMonth" &&
          Number(state.filters.drillEndMonth) < Number(state.filters.drillStartMonth)
        ) {
          state.filters.drillStartMonth = state.filters.drillEndMonth;
          renderFilterControls();
        }
        updateDashboard();
      });

      wrap.appendChild(span);
      wrap.appendChild(sel);
      return wrap;
    }

    function renderKPIs(kpis) {
      kpiContainer.innerHTML = kpis
        .map(
          (k) => `
          <div class="pg-kpi-card">
            <span class="pg-kpi-label">${k.label}</span>
            <strong class="pg-kpi-value">${k.value}</strong>
            <span class="pg-kpi-sub">${k.sub}</span>
          </div>`
        )
        .join("");
    }

    function baseChartOptions(type) {
      const isRadial = type === "doughnut" || type === "pie" || type === "radar";
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "#e6dfd7",
              font: { family: "Plus Jakarta Sans", size: 11 },
            },
          },
          tooltip: {
            backgroundColor: "rgba(14, 10, 8, 0.94)",
            borderColor: "rgba(255, 140, 36, 0.65)",
            borderWidth: 1,
            titleColor: "#ffb347",
            bodyColor: "#f7f4f0",
            padding: 10,
          },
        },
        scales: isRadial
          ? type === "radar"
            ? {
                r: {
                  grid: { color: COLORS.grid },
                  angleLines: { color: COLORS.grid },
                  pointLabels: { color: "#e6dfd7", font: { size: 11 } },
                  ticks: { display: false },
                },
              }
            : {}
          : {
              x: {
                grid: { color: "rgba(255, 165, 80, 0.06)" },
                ticks: { color: COLORS.tick, font: { size: 11 } },
              },
              y: {
                grid: { color: COLORS.grid },
                ticks: { color: COLORS.tick, font: { size: 11 } },
              },
            },
      };
    }

    function setChart(slotIdx, title, desc, chartConfig) {
      document.getElementById(titleIds[slotIdx]).textContent = title;
      document.getElementById(descIds[slotIdx]).textContent = desc;
      state.chartConfigs[slotIdx] = { title, desc, config: chartConfig };

      if (state.charts[slotIdx]) {
        state.charts[slotIdx].destroy();
        state.charts[slotIdx] = null;
      }

      if (typeof window.Chart !== "function") return;
      const canvas = document.getElementById(canvasIds[slotIdx]);
      if (!canvas) return;
      state.charts[slotIdx] = new window.Chart(canvas.getContext("2d"), chartConfig);
    }

    function updateFifaView() {
      sourceBadge.className = "pg-source-badge is-real";
      sourceBadge.textContent = "Actual CSV Dataset: Projects/Fifa-dashboard-main/FIFA - 2022.csv (32 Teams)";

      const f = state.filters;
      let rows = (state.fifaData || []).slice();
      if (f.fifaStage === "top4") rows = rows.filter((r) => r.position <= 4);
      else if (f.fifaStage === "top8") rows = rows.filter((r) => r.position <= 8);
      else if (f.fifaStage === "top16") rows = rows.filter((r) => r.position <= 16);
      else if (f.fifaStage === "group") rows = rows.filter((r) => r.position > 16);

      const minPts = Number(f.fifaMinPoints) || 0;
      rows = rows.filter((r) => r.points >= minPts);
      if (f.fifaTeam !== "all") rows = rows.filter((r) => r.team === f.fifaTeam);

      const totalGoals = rows.reduce((s, r) => s + r.gf, 0);
      const totalWins = rows.reduce((s, r) => s + r.win, 0);
      const avgPts = rows.length ? (rows.reduce((s, r) => s + r.points, 0) / rows.length).toFixed(1) : "0";
      const leader = rows[0] ? `${rows[0].team} (${rows[0].points} pts)` : "No Match";

      renderKPIs([
        { label: "Teams Matched", value: String(rows.length), sub: "Filtered from 32 FIFA teams" },
        { label: "Total Goals Scored", value: String(totalGoals), sub: `${totalWins} total match wins` },
        { label: "Average Points", value: avgPts, sub: "Mean points in selection" },
        { label: "Highest Ranked", value: leader, sub: "Rank by official CSV position" },
      ]);

      const topSlice = rows.slice(0, 12);
      setChart(
        0,
        "Points & Wins by Country",
        "Compares total tournament points and match wins for the highest-ranked countries in the current filter.",
        {
          type: "bar",
          data: {
            labels: topSlice.map((r) => r.team),
            datasets: [
              {
                label: "Points",
                data: topSlice.map((r) => r.points),
                backgroundColor: "rgba(255, 140, 36, 0.82)",
                borderColor: COLORS.amber,
                borderWidth: 1,
                borderRadius: 6,
              },
              {
                label: "Wins",
                data: topSlice.map((r) => r.win),
                backgroundColor: "rgba(255, 195, 110, 0.45)",
                borderColor: COLORS.cream,
                borderWidth: 1,
                borderRadius: 6,
              },
            ],
          },
          options: baseChartOptions("bar"),
        }
      );

      const totalDraws = rows.reduce((s, r) => s + r.draw, 0);
      const totalLosses = rows.reduce((s, r) => s + r.loss, 0);
      setChart(
        1,
        "Match Outcome Split (Win / Draw / Loss)",
        "Shows the overall proportion of wins, draws, and losses across the selected World Cup teams.",
        {
          type: "doughnut",
          data: {
            labels: ["Wins", "Draws", "Losses"],
            datasets: [
              {
                data: [totalWins, totalDraws, totalLosses],
                backgroundColor: [COLORS.orange, COLORS.amber, "rgba(255, 255, 255, 0.18)"],
                borderColor: "#120d09",
                borderWidth: 2,
              },
            ],
          },
          options: baseChartOptions("doughnut"),
        }
      );

      const radarTeams = rows.slice(0, 3);
      const palette = [
        { bg: "rgba(255, 140, 36, 0.25)", border: "#ff8c24" },
        { bg: "rgba(255, 209, 102, 0.2)", border: "#ffd166" },
        { bg: "rgba(56, 189, 248, 0.18)", border: "#38bdf8" },
      ];
      setChart(
        2,
        "Top Teams Multi-Metric Comparison",
        "Radar comparison of Points, Wins, Goals For, Goal Difference, and Games Played for up to the top 3 matching countries.",
        {
          type: "radar",
          data: {
            labels: ["Points", "Wins", "Goals For", "Goal Diff", "Games Played"],
            datasets: radarTeams.map((t, idx) => ({
              label: t.team,
              data: [t.points, t.win, t.gf, Math.max(0, t.gd), t.played],
              backgroundColor: palette[idx].bg,
              borderColor: palette[idx].border,
              pointBackgroundColor: palette[idx].border,
              borderWidth: 2,
            })),
          },
          options: baseChartOptions("radar"),
        }
      );
    }

    function updateHealthView() {
      sourceBadge.className = "pg-source-badge is-real";
      sourceBadge.textContent = "Actual CSV Dataset: Projects/Health-dashboard-main/health insurance.csv (250 Plans)";

      const f = state.filters;
      let rows = (state.healthData || []).slice();
      if (f.healthState !== "all") rows = rows.filter((r) => r.state === f.healthState);
      if (f.healthMetal !== "all") rows = rows.filter((r) => r.metal === f.healthMetal);
      if (f.healthTobacco !== "all") rows = rows.filter((r) => r.tobacco === f.healthTobacco);
      if (f.healthAge === "18-30") rows = rows.filter((r) => r.age >= 18 && r.age <= 30);
      else if (f.healthAge === "31-45") rows = rows.filter((r) => r.age >= 31 && r.age <= 45);
      else if (f.healthAge === "46-64") rows = rows.filter((r) => r.age >= 46 && r.age <= 64);

      const n = rows.length;
      const avgPrem = n ? rows.reduce((s, r) => s + r.premium, 0) / n : 0;
      const avgDed = n ? rows.reduce((s, r) => s + r.deductible, 0) / n : 0;
      const avgOop = n ? rows.reduce((s, r) => s + r.oopMax, 0) / n : 0;

      renderKPIs([
        { label: "Matching Plans", value: String(n), sub: "Filtered from 250 CSV plans" },
        { label: "Avg Monthly Premium", value: `$${avgPrem.toFixed(0)}`, sub: "Mean monthly plan cost" },
        { label: "Avg Deductible", value: `$${Math.round(avgDed).toLocaleString()}`, sub: "Annual deductible mean" },
        { label: "Avg Out-of-Pocket Max", value: `$${Math.round(avgOop).toLocaleString()}`, sub: "Maximum annual liability" },
      ]);

      const stateGroups = new Map();
      for (const r of rows) {
        if (!stateGroups.has(r.state)) stateGroups.set(r.state, []);
        stateGroups.get(r.state).push(r);
      }
      const stateLabels = [...stateGroups.keys()].sort().slice(0, 10);
      const statePrem = stateLabels.map((st) => {
        const list = stateGroups.get(st);
        return Math.round(list.reduce((s, x) => s + x.premium, 0) / list.length);
      });
      const stateDed = stateLabels.map((st) => {
        const list = stateGroups.get(st);
        return Math.round(list.reduce((s, x) => s + x.deductible, 0) / (list.length * 10));
      });

      setChart(
        0,
        "State-Wise Average Premium vs. Deductible (÷10)",
        "Compares average monthly premiums ($) against scaled deductibles ($ ÷ 10) across states in the filtered dataset.",
        {
          type: "bar",
          data: {
            labels: stateLabels,
            datasets: [
              {
                label: "Avg Monthly Premium ($)",
                data: statePrem,
                backgroundColor: "rgba(255, 140, 36, 0.85)",
                borderRadius: 6,
              },
              {
                label: "Avg Deductible ($ ÷ 10)",
                data: stateDed,
                backgroundColor: "rgba(255, 209, 102, 0.45)",
                borderRadius: 6,
              },
            ],
          },
          options: baseChartOptions("bar"),
        }
      );

      const ratingCounts = new Map();
      for (const r of rows) {
        ratingCounts.set(r.ratingArea, (ratingCounts.get(r.ratingArea) || 0) + 1);
      }
      const topRatings = [...ratingCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
      setChart(
        1,
        "Rating Area Distribution (Top 6)",
        "Shows how plans are distributed across the most common insurance rating areas in the selected subset.",
        {
          type: "pie",
          data: {
            labels: topRatings.map((x) => x[0]),
            datasets: [
              {
                data: topRatings.map((x) => x[1]),
                backgroundColor: [
                  "#ff8c24",
                  "#ffb347",
                  "#d95a00",
                  "#ffd166",
                  "#ff6b35",
                  "#9e6b43",
                ],
                borderColor: "#120d09",
                borderWidth: 2,
              },
            ],
          },
          options: baseChartOptions("pie"),
        }
      );

      const ageBuckets = [
        { label: "18–29", min: 18, max: 29 },
        { label: "30–39", min: 30, max: 39 },
        { label: "40–49", min: 40, max: 49 },
        { label: "50–59", min: 50, max: 59 },
        { label: "60–64", min: 60, max: 64 },
      ];
      const bucketPrem = ageBuckets.map((b) => {
        const sub = rows.filter((r) => r.age >= b.min && r.age <= b.max);
        return sub.length ? Math.round(sub.reduce((s, x) => s + x.premium, 0) / sub.length) : 0;
      });
      setChart(
        2,
        "Average Monthly Premium by Age Group",
        "Line trend displaying how average monthly plan premiums vary across adult age brackets in the CSV.",
        {
          type: "line",
          data: {
            labels: ageBuckets.map((b) => b.label),
            datasets: [
              {
                label: "Avg Monthly Premium ($)",
                data: bucketPrem,
                borderColor: COLORS.orange,
                backgroundColor: "rgba(255, 140, 36, 0.2)",
                fill: true,
                tension: 0.35,
                pointBackgroundColor: COLORS.amber,
                pointRadius: 4,
              },
            ],
          },
          options: baseChartOptions("line"),
        }
      );
    }

    function updateDrillView() {
      sourceBadge.className = "pg-source-badge is-sample";
      sourceBadge.textContent =
        "Sample Demonstration Dataset (Raw CSV not included in Projects/Drill-Analysis-dashboard-main)";

      const f = state.filters;
      const startM = Number(f.drillStartMonth);
      const endM = Number(f.drillEndMonth);

      let rows = DRILL_SAMPLE_DATA.filter((d) => d.monthIdx >= startM && d.monthIdx <= endM);
      if (f.drillMachine !== "all") rows = rows.filter((d) => d.machine === f.drillMachine);
      if (f.drillProduct !== "all") rows = rows.filter((d) => d.product === f.drillProduct);

      const totalActual = rows.reduce((s, r) => s + r.actualQty, 0);
      const totalRejected = rows.reduce((s, r) => s + r.rejectedQty, 0);
      const rejRate = totalActual ? ((totalRejected / totalActual) * 100).toFixed(2) : "0.00";
      const totalDowntime = rows.reduce((s, r) => s + r.downtimeHrs, 0);
      const avgFail = rows.length
        ? ((rows.reduce((s, r) => s + r.failureRate, 0) / rows.length) * 100).toFixed(1)
        : "0.0";

      renderKPIs([
        { label: "Total Production (Sample)", value: formatCompact(totalActual), sub: `${MONTHS[startM]} – ${MONTHS[endM]}` },
        { label: "Rejection Rate", value: `${rejRate}%`, sub: `${formatCompact(totalRejected)} rejected units` },
        { label: "Machine Downtime", value: `${formatCompact(totalDowntime)} hrs`, sub: "Cumulative sample downtime" },
        { label: "Avg Failure Rate", value: `${avgFail}%`, sub: `${rows.length} machine-month records` },
      ]);

      setChart(
        0,
        "Production & Energy Consumption Trend",
        "Monthly trend (sample demo) comparing production output (M units) and energy consumption (MWh) across the selected date range.",
        {
          type: "line",
          data: {
            labels: rows.map((r) => r.month.slice(0, 3)),
            datasets: [
              {
                label: "Production Output (M)",
                data: rows.map((r) => +(r.actualQty / 1e6).toFixed(2)),
                borderColor: COLORS.orange,
                backgroundColor: "rgba(255, 140, 36, 0.18)",
                fill: true,
                tension: 0.3,
              },
              {
                label: "Energy Usage (MWh ÷ 1M)",
                data: rows.map((r) => +(r.energy / 1e6).toFixed(2)),
                borderColor: COLORS.amber,
                borderDash: [5, 4],
                tension: 0.3,
              },
            ],
          },
          options: baseChartOptions("line"),
        }
      );

      setChart(
        1,
        "Machine Downtime by Machine ID",
        "Sample comparison of cumulative downtime hours across individual drill machines.",
        {
          type: "bar",
          data: {
            labels: rows.map((r) => r.machine),
            datasets: [
              {
                label: "Downtime (K hrs)",
                data: rows.map((r) => +(r.downtimeHrs / 1000).toFixed(2)),
                backgroundColor: "rgba(255, 140, 36, 0.8)",
                borderRadius: 6,
              },
            ],
          },
          options: baseChartOptions("bar"),
        }
      );

      const accepted = Math.max(0, totalActual - totalRejected);
      setChart(
        2,
        "Accepted vs. Rejected Output",
        "Sample quality split showing accepted production relative to rejected drill throw units.",
        {
          type: "doughnut",
          data: {
            labels: ["Accepted Output", "Rejected Units"],
            datasets: [
              {
                data: [accepted, totalRejected],
                backgroundColor: [COLORS.orange, "rgba(255, 99, 71, 0.78)"],
                borderColor: "#120d09",
                borderWidth: 2,
              },
            ],
          },
          options: baseChartOptions("doughnut"),
        }
      );
    }

    async function updateDashboard() {
      await ensureDatasets();
      if (state.project === "fifa") updateFifaView();
      else if (state.project === "health") updateHealthView();
      else updateDrillView();
    }

    function openChartModal(slotIdx) {
      const entry = state.chartConfigs[slotIdx];
      if (!entry || !modalEl) return;

      modalTitle.textContent = entry.title;
      modalDesc.textContent = entry.desc;
      modalEl.classList.add("is-open");
      modalEl.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      if (state.modalChart) {
        state.modalChart.destroy();
        state.modalChart = null;
      }

      if (typeof window.Chart === "function") {
        const ctx = document.getElementById("pg-modal-canvas").getContext("2d");
        const clonedConfig = {
          type: entry.config.type,
          data: entry.config.data,
          options: { ...entry.config.options, maintainAspectRatio: false },
        };
        state.modalChart = new window.Chart(ctx, clonedConfig);
      }
    }

    function closeChartModal() {
      if (!modalEl) return;
      modalEl.classList.remove("is-open");
      modalEl.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (state.modalChart) {
        state.modalChart.destroy();
        state.modalChart = null;
      }
    }

    projectSelect?.addEventListener("change", (e) => {
      state.project = e.target.value;
      renderFilterControls();
      updateDashboard();
    });

    resetBtn?.addEventListener("click", () => {
      state.filters = {
        fifaStage: "all",
        fifaMinPoints: "0",
        fifaTeam: "all",
        healthState: "all",
        healthMetal: "all",
        healthTobacco: "all",
        healthAge: "all",
        drillMachine: "all",
        drillProduct: "all",
        drillStartMonth: "0",
        drillEndMonth: "11",
      };
      renderFilterControls();
      updateDashboard();
    });

    root.querySelectorAll("[data-expand-chart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openChartModal(Number(btn.dataset.expandChart));
      });
    });

    modalClose?.addEventListener("click", closeChartModal);
    modalEl?.addEventListener("click", (e) => {
      if (e.target === modalEl) closeChartModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl?.classList.contains("is-open")) {
        closeChartModal();
      }
    });

    ensureDatasets().then(() => {
      renderFilterControls();
      updateDashboard();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createPlayground);
  } else {
    createPlayground();
  }
})();
