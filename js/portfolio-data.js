(() => {
  const PROFILE = {
    name: "Aakash S",
    role: "Data Analyst | Power BI & Tableau | Python & SQL",
    location: "Karaikal, Puducherry, India",
    phone: "+91 63748 82974",
    email: "aakashoctober@gmail.com",
    resumeFile: "AAKASH_S_Profile (2).pdf",
    githubPrimary: "https://github.com/Akaashviz?tab=repositories",
    githubCV: "https://github.com/Aakashoctober",
    linkedin: "https://www.linkedin.com",
    languages: ["Tamil (Fluent)", "Kannada (Native/Fluent)", "English (Fluent — written & spoken)"],
    objective:
      "To develop effective dashboards, reports, and business intelligence solutions using tools such as Power BI and Tableau for improved monitoring, analysis, and decision-making.",
  };

  const SKILLS_RADAR = [
    {
      key: "python",
      label: "Python",
      level: 85,
      group: "Programming & Scripting",
      description: "Data loading, transformation, numerical operations, and analytical scripting.",
      tools: ["Python 3", "Pandas", "NumPy", "Matplotlib", "Java (basic)"],
    },
    {
      key: "sql",
      label: "SQL",
      level: 82,
      group: "Databases & Querying",
      description: "Extracting, joining, and summarizing relational datasets from MySQL.",
      tools: ["MySQL", "SELECT Queries", "Joins", "Aggregations", "Subqueries"],
    },
    {
      key: "powerbi",
      label: "Power BI",
      level: 88,
      group: "Business Intelligence",
      description: "Building interactive multi-visual dashboards, slicers, KPIs, and data models.",
      tools: ["Power BI Desktop", "Interactive Slicers", "KPI Cards", "Data Modeling", "Drill-Down Views"],
    },
    {
      key: "tableau",
      label: "Tableau",
      level: 78,
      group: "Business Intelligence",
      description: "Designing visual stories and executive business intelligence reports.",
      tools: ["Tableau", "Interactive Charts", "Comparative Dashboards", "Filters"],
    },
    {
      key: "excel",
      label: "Microsoft Excel",
      level: 86,
      group: "Spreadsheets & Reporting",
      description: "Structuring business reports, lookups, pivot summaries, and formatted exports.",
      tools: ["MS Excel", "VLOOKUP", "Pivot Tables", "Charts", "Data Export"],
    },
    {
      key: "analysis",
      label: "Data Analysis",
      level: 85,
      group: "Analytical Thinking",
      description: "Trend detection, aggregations, descriptive statistics, and business insight generation.",
      tools: ["groupby & Aggregations", "Mean / Median", "Trend Analysis", "KPI Monitoring"],
    },
    {
      key: "visualization",
      label: "Data Visualization",
      level: 86,
      group: "Visual Storytelling",
      description: "Communicating patterns clearly using bar, line, donut, scatter, and map visuals.",
      tools: ["Power BI", "Tableau", "Matplotlib", "Bar / Line / Pie / Scatter"],
    },
    {
      key: "cleaning",
      label: "Data Cleaning",
      level: 88,
      group: "Data Preparation",
      description: "Preparing messy raw CSV and SQL tables for reliable downstream analytics.",
      tools: ["isnull", "fillna", "dropna", "drop_duplicates", "astype", "str methods", "np.where", "rename", "replace"],
    },
  ];

  const TIMELINE_MILESTONES = [
    {
      id: "sslc",
      period: "2018 – 2019",
      title: "SSLC — St Mary's Higher Secondary School",
      badge: "81%",
      category: "Education",
      summary:
        "Completed Secondary School Leaving Certificate (SSLC) at St Mary's Higher Secondary School with 81%, building core mathematics and analytical foundations.",
      technologies: ["Mathematics", "Science", "Analytical Foundations"],
      certificate: {
        title: "SSLC Academic Record (2018–2019)",
        issuer: "St Mary's Higher Secondary School",
        details: "Completed SSLC with 81% overall academic score (as listed in Aakash S's CV).",
        skills: ["Mathematics", "General Science", "English"],
      },
    },
    {
      id: "diploma",
      period: "2021 – 2024",
      title: "Diploma — Don Bosco Polytechnic College",
      badge: "87%",
      category: "Education",
      summary:
        "Graduated with a Diploma from Don Bosco Polytechnic College achieving 87%, strengthening technical problem-solving and computing discipline.",
      technologies: ["Technical Foundations", "Problem Solving", "Computing"],
      certificate: {
        title: "Polytechnic Diploma (2021–2024)",
        issuer: "Don Bosco Polytechnic College",
        details: "Completed Diploma program with 87% aggregate score (as listed in Aakash S's CV).",
        skills: ["Engineering Fundamentals", "Logical Problem Solving"],
      },
    },
    {
      id: "btech",
      period: "2024 – 2027",
      title: "B.Tech AI & Data Science — Dhanalakshmi Srinivasan Engineering College (A)",
      badge: "8.1 CGPA",
      category: "Education",
      summary:
        "Pursuing B.Tech in Artificial Intelligence and Data Science in Perambalur with an 8.1 CGPA, focusing on data analytics, databases, Python, and BI.",
      technologies: ["Python", "MySQL", "Data Science", "Statistics", "Java (basic)"],
      certificate: {
        title: "B.Tech Artificial Intelligence & Data Science",
        issuer: "Dhanalakshmi Srinivasan Engineering College (A), Perambalur",
        details: "2024–2027 Batch • Current Academic Standing: 8.1 CGPA.",
        skills: ["AI & Data Science", "Python", "MySQL", "Data Analytics"],
      },
    },
    {
      id: "nextgen-intern",
      period: "Internship",
      title: "NextGen Solution — Data Analytics Internship",
      badge: "Internship",
      category: "Experience",
      summary:
        "Worked on real-world datasets using Python and MS Excel, and built dashboards and analytical reports to support business decision-making.",
      technologies: ["Python", "MS Excel", "Dashboards", "Business Reporting"],
      certificate: {
        title: "Data Analytics Internship & Course — NextGen Solution",
        issuer: "NextGen Solution",
        details:
          "Completed Data Analytics internship working with real-world datasets and certified coursework covering Excel, SQL, Tableau, Power BI, and Python.",
        skills: ["Excel", "SQL", "Tableau", "Power BI", "Python"],
      },
    },
    {
      id: "dvein-intern",
      period: "Internship",
      title: "Dvein Innovation Pvt Ltd — Data Analytics Internship",
      badge: "Internship",
      category: "Experience",
      summary:
        "Analyzed real-world datasets using Python and MS Excel, creating dashboards and structured reports to drive business insights.",
      technologies: ["Python", "MS Excel", "Data Reporting", "Decision Support"],
      certificate: {
        title: "Data Analytics Internship & Course — Dvein Innovation Pvt Ltd",
        issuer: "Dvein Innovation Pvt Ltd",
        details:
          "Completed Data Analytics internship handling real-world datasets and certified coursework covering Excel, SQL, Tableau, Power BI, and Python.",
        skills: ["Excel", "SQL", "Tableau", "Power BI", "Python"],
      },
    },
    {
      id: "certifications",
      period: "Certifications",
      title: "Technical Certifications & Training",
      badge: "BI & Analytics",
      category: "Certification",
      summary:
        "Completed specialized Data Analytics training programs at both NextGen Solution and Dvein Innovation Pvt Ltd across the core BI and data stack.",
      technologies: ["Excel", "SQL", "Tableau", "Power BI", "Python"],
      certificate: {
        title: "Data Analytics Training & Certifications",
        issuer: "NextGen Solution & Dvein Innovation Pvt Ltd",
        details:
          "Verified CV coursework covering MS Excel (VLOOKUP, Pivot Tables, Charts), MySQL, Tableau, Power BI, and Python (Pandas, NumPy, Matplotlib).",
        skills: ["Excel", "SQL", "Tableau", "Power BI", "Python"],
      },
    },
    {
      id: "projects",
      period: "Portfolio",
      title: "Completed Analytics & BI Projects",
      badge: "6 Projects",
      category: "Projects",
      summary:
        "Delivered interactive Power BI dashboards (Drill Throw Analysis, FIFA 2022, Health Insurance) and Python/SQL projects (Sales Data Analysis, Student Performance Analysis, Student Management System).",
      technologies: ["Power BI", "Python", "Pandas", "NumPy", "MySQL", "Matplotlib", "MS Excel"],
      certificate: null,
    },
  ];

  function answerQuestion(question) {
    const q = String(question || "").toLowerCase();

    if (/(who is|about|introduce|background|objective|summary)/.test(q)) {
      return (
        "Aakash S is a Data Analyst from Karaikal, Puducherry, currently pursuing a B.Tech in Artificial Intelligence and Data Science (2024–2027, 8.1 CGPA) at Dhanalakshmi Srinivasan Engineering College (A). " +
        "His focus is building effective Power BI and Tableau dashboards, SQL queries, and Python data workflows for better business monitoring and decision-making."
      );
    }
    if (/(power bi|dashboard|drill|fifa|health|project)/.test(q)) {
      return (
        "Aakash's featured Power BI and analytics projects include:\n" +
        "• Drill Throw Analysis Dashboard — monitors manufacturing rejection rates, machine failures, downtime, sensor correlation, and energy consumption.\n" +
        "• FIFA 2022 Dashboard — explores World Cup team wins, losses, goals, points, and per-country drill-downs.\n" +
        "• Health Insurance Dashboard — compares premiums, deductibles, out-of-pocket maximums, and rating areas by state.\n" +
        "• CV Python/SQL Projects — Sales Data Analysis, Student Performance Analysis, and Student Management System."
      );
    }
    if (/(skill|tech|tool|stack|python|sql|excel|tableau|clean)/.test(q)) {
      return (
        "Aakash's verified technical skills:\n" +
        "• Languages: Python (Pandas, NumPy, Matplotlib), Java (basic)\n" +
        "• Data Cleaning: isnull, fillna, dropna, drop_duplicates, astype, str methods, np.where, rename, replace\n" +
        "• Database: SQL — MySQL (queries, joins, aggregations, subqueries)\n" +
        "• Spreadsheets & BI: MS Excel (VLOOKUP, Pivot Tables, Charts), Power BI, Tableau\n" +
        "• Version Control: Git & GitHub"
      );
    }
    if (/(intern|experience|work|nextgen|dvein|certif|course)/.test(q)) {
      return (
        "Aakash completed Data Analytics internships and certifications at:\n" +
        "1. NextGen Solution — worked on real-world datasets using Python & Excel, built dashboards/reports, and completed Data Analytics certification (Excel, SQL, Tableau, Power BI, Python).\n" +
        "2. Dvein Innovation Pvt Ltd — worked on real-world datasets using Python & Excel, built dashboards/reports, and completed Data Analytics certification (Excel, SQL, Tableau, Power BI, Python)."
      );
    }
    if (/(edu|college|school|degree|cgpa|diploma|sslc|study)/.test(q)) {
      return (
        "Aakash's education from his CV:\n" +
        "• B.Tech – AI & Data Science (2024–2027), Dhanalakshmi Srinivasan Engineering College (A) — 8.1 CGPA\n" +
        "• Diploma (2021–2024), Don Bosco Polytechnic College — 87%\n" +
        "• SSLC (2018–2019), St Mary's Higher Secondary School — 81%"
      );
    }
    if (/(resume|cv|download|pdf|print)/.test(q)) {
      return (
        "You can view Aakash's original PDF resume in a modal, download it, or print it directly from the Smart Resume Center section (#resume) on this page."
      );
    }
    if (/(contact|email|phone|reach|hire|location|github)/.test(q)) {
      return (
        "You can contact Aakash S at:\n" +
        "• Email: aakashoctober@gmail.com\n" +
        "• Phone: +91 63748 82974\n" +
        "• Location: Karaikal, Puducherry\n" +
        "• GitHub: github.com/Akaashviz & github.com/Aakashoctober"
      );
    }

    return (
      "I can share verified details about Aakash S's introduction, technical skills, Power BI & Python projects, internships at NextGen Solution & Dvein Innovation Pvt Ltd, education, resume PDF, or contact details. Ask any of the suggested questions below!"
    );
  }

  window.PortfolioData = {
    PROFILE,
    SKILLS_RADAR,
    TIMELINE_MILESTONES,
    answerQuestion,
  };
})();
