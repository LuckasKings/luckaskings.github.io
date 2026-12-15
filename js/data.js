/* Bilingual Portfolio Data Store (EN-US & PT-BR)
 * Plain global object so the site runs seamlessly via GitHub Pages AND file://
 */
window.PORTFOLIO_DATA = {
  meta: {
    name: "Lucas Leonardo Ciaramella Reis",
    handle: "LuckasKings",
    location: "Porto Alegre, RS, Brazil",
    email: "llcreis@hotmail.com",
    phoneDisplay: "+55 (51) 98583-2065",
    whatsappUrl: "https://wa.me/5551985832065",
    linkedinUrl: "https://www.linkedin.com/in/lucasleonardodata/",
    githubUrl: "https://github.com/LuckasKings",
    portfolioUrl: "https://luckaskings.github.io/"
  },
  en: {
    langCode: "en",
    nav: {
      impact: "01.impact",
      projects: "02.case_studies",
      architecture: "03.pipeline",
      experience: "04.timeline",
      stack: "05.stack",
      cv: "06.cv",
      contact: "07.uplink"
    },
    hero: {
      sysLeft: "SYS://DATA-LAB // NODE:LUCKASKINGS",
      sysRight: "ONLINE · PORTO ALEGRE, BR",
      whoami: "$ whoami",
      role: "Senior Data Analyst · Analytics Engineer · Health-Tech AI",
      lead: "+8 years turning fragmented clinical, financial, and operational datasets into automated ETL pipelines, high-adoption Power BI ecosystems, and calibrated ML decision systems.",
      ctaPrimary: "Explore Case Studies",
      ctaSecondary: "Print / Save PDF CV",
      ctaContact: "Direct Uplink",
      mottoLabel: "CORE PRINCIPLE",
      mottoText: "Data Exploration → Modeling & Automation → Actionable Clinical & Business Impact"
    },
    kpis: [
      { value: "8+", numeric: 8, suffix: "+", label: "Years in Data & BI", sub: "Healthcare, Logistics & Finance", accent: "cyan" },
      { value: "120+", numeric: 120, suffix: "+", label: "Dashboards Shipped", sub: "Power BI, DAX & Streamlit", accent: "green" },
      { value: "60+", numeric: 60, suffix: "+", label: "ETL & QA Automations", sub: "Python, SQL, DuckDB & Airflow", accent: "magenta" },
      { value: "38.3M+", numeric: 38.3, suffix: "M+", label: "Hospitalizations Modeled", sub: "27 Brazilian States · SIH/SUS", accent: "amber" }
    ],
    impactSection: {
      eyebrow: "~/impact_telemetry",
      title: "Verified Impact & Core Capabilities",
      subtitle: "Production metrics consolidated from clinical analytics, logistics optimization, and public health data engineering.",
      matrixTitle: "CAPABILITY MATRIX // PRODUCTION READINESS",
      bars: [
        { name: "SQL, DuckDB & Dimensional Modeling", pct: 96, detail: "T-SQL, PostgreSQL, DuckDB OLAP cubes, query tuning (-70% latency)", accent: "cyan" },
        { name: "Python ETL, Pandas & Data Quality", pct: 94, detail: "Idempotent ingestion, deduplication, automated QA checks (-85% manual effort)", accent: "green" },
        { name: "Power BI, DAX & Executive Storytelling", pct: 96, detail: "KPI ecosystems, board decks, clinical cockpits & self-service BI", accent: "amber" },
        { name: "Clinical ML, Econometrics & MLOps", pct: 88, detail: "Calibrated LightGBM, Overlap Weights, Two-Part GLM, Champion/Challenger", accent: "magenta" }
      ]
    },
    architectureSection: {
      eyebrow: "~/data_pipeline_pulse",
      title: "End-to-End Execution Architecture",
      subtitle: "Live clinical-grade telemetry mindset applied from raw ingestion to executive and bedside decisions.",
      waveLabel: "CLINICAL & CARDIOVASCULAR TELEMETRY STREAM // CONTINUOUS MLOPS",
      nodes: [
        { step: "01. INGEST", tools: "DataSUS FTP · SQL Server · APIs", desc: "Parallel idempotent extraction with natural-key deduplication & schema contracts.", accent: "cyan" },
        { step: "02. ENGINEER", tools: "Hive Parquet · DuckDB · Python", desc: "ZSTD partitioned lakehouse + sub-second OLAP deploy cubes for cloud apps.", accent: "green" },
        { step: "03. MODEL", tools: "LightGBM · Two-Part GLM · ATO", desc: "Intake-only clinical calibration, drift monitoring & causal overlap weighting.", accent: "magenta" },
        { step: "04. IMPACT", tools: "Streamlit · Power BI · 300-DPI", desc: "Trilingual interactive cockpits, A0 scientific posters & bedside decision flags.", accent: "amber" }
      ]
    },
    projectsSection: {
      eyebrow: "~/featured_case_studies",
      title: "Flagship Data & Health-Tech AI Systems",
      subtitle: "Click any case study to inspect the full architecture, verified model benchmarks, and 300-DPI scientific figures.",
      inspectBtn: "Inspect Deep Case Study",
      liveBtn: "Live Streamlit App",
      repoBtn: "GitHub Repo",
      expandHint: "Click to expand",
      modalTabs: {
        overview: "Overview & Impact",
        architecture: "Architecture",
        benchmarks: "Benchmarks & Findings",
        figures: "300-DPI Figures"
      },
      outcomesLabels: {
        mortality: "In-Hospital Mortality",
        longStay: "Long Stay (≥ 15 days)"
      }
    },
    projects: [
      {
        id: "conecte_sus",
        badge: "LIVE MLOPS · CONTINUOUS V6",
        accent: "cyan",
        title: "Conecte SUS",
        subtitle: "National SIH/SUS Lakehouse, Epidemiology & Hospital Clinical AI",
        previewGif: "./assets/preview-conecte-sus.gif?v=2",
        previewLabel: "LIVE DASHBOARD PREVIEW",
        repoUrl: "https://github.com/LuckasKings/conecte_sus",
        liveUrl: "https://contecte-sus-lucasleodata.streamlit.app/",
        heroStats: [
          { k: "38,306,556", v: "Deduplicated Rows" },
          { k: "0.9107", v: "Mortality ROC-AUC" },
          { k: "888", v: "Hive ZSTD Partitions" },
          { k: "27 UFs", v: "National Coverage" }
        ],
        summary: "End-to-end continuous Data Engineering and Clinical AI platform built over official Brazilian SUS hospitalization microdata (2024–2026), featuring an 11.81 MB DuckDB OLAP cube, ethical intake-only risk modeling, and automated biweekly Champion vs. Challenger MLOps.",
        highlights: [
          "Solves two bedside challenges right at admission: flagging Long Length of Stay (15+ days) and prioritizing ICU monitoring via In-Hospital Mortality risk.",
          "Ethical decoupling & zero data leakage: race/ethnicity and admission month stay in Tab 1 for equity/seasonality auditing, while inference uses strictly 9 intake-known features.",
          "Hybrid cloud deployment: 38.31M rows compressed into a 11.81 MB multi-year DuckDB cube + 30k stratified ward sample synced via GitHub Releases.",
          "Automated biweekly GitHub Actions pipeline (5th & 20th) evaluates clinical drift (60k recent cases) and promotes Champion LightGBM V6 only on non-regressive gains."
        ],
        stack: ["Python 3.11+", "DuckDB", "LightGBM V6", "XGBoost", "Scikit-Learn", "Hive Parquet (ZSTD)", "Streamlit (PT/EN/ES)", "Plotly", "GitHub Actions"],
        architectureFlow: [
          "Official DataSUS FTP (888+ partitions · 2024/01–2026/09 · 27 States)",
          "Parallel Idempotent Python Ingestion → Hive ZSTD Parquet Lakehouse (38.31M rows)",
          "DuckDB Hybrid Engine → 11.81 MB Multi-Year Cube + 30k Stratified Ward Sample",
          "Continuous V6 MLOps → Drift Monitor (60k) + Champion/Challenger + 300-DPI Plots",
          "6-Tab Trilingual Streamlit App (Epidemiology, QA Contract, AI, Ward Cockpit, Dictionary, Architecture)"
        ],
        benchmarks: {
          note: "Temporal blind holdout (300,000 cases) after 2.4M training rows — Continuous LightGBM V6 promoted as production Champion with zero regressions across both outcomes.",
          mortality: [
            { model: "LightGBM V6 (Champion)", roc: 0.9107, pr: 0.3089, brier: 0.0300, sens: "89.55%", spec: "77.49%", winner: true },
            { model: "XGBoost", roc: 0.9100, pr: 0.3099, brier: 0.0300, sens: "89.14%", spec: "77.86%", winner: false },
            { model: "Logistic Regression", roc: 0.8988, pr: 0.2908, brier: 0.0305, sens: "88.68%", spec: "75.90%", winner: false },
            { model: "Random Forest", roc: 0.8967, pr: 0.2723, brier: 0.0308, sens: "89.06%", spec: "75.14%", winner: false }
          ],
          longStay: [
            { model: "LightGBM V6 (Champion)", roc: 0.8447, pr: 0.3493, brier: 0.0469, sens: "83.74%", spec: "67.78%", winner: true },
            { model: "XGBoost", roc: 0.8432, pr: 0.3483, brier: 0.0470, sens: "83.04%", spec: "68.10%", winner: false },
            { model: "Random Forest", roc: 0.8271, pr: 0.3236, brier: 0.0477, sens: "82.36%", spec: "65.80%", winner: false },
            { model: "Logistic Regression", roc: 0.8226, pr: 0.3169, brier: 0.0481, sens: "82.19%", spec: "65.13%", winner: false }
          ]
        },
        figures: [
          {
            title: "ROC & Precision-Recall Curves (V5/V6)",
            caption: "Discrimination benchmark across Logistic Regression, Random Forest, XGBoost, and calibrated LightGBM.",
            url: "https://raw.githubusercontent.com/LuckasKings/conecte_sus/main/figuras/fig_roc_pr_curvas_v5.png"
          },
          {
            title: "Isotonic Probability Calibration",
            caption: "Reliability diagrams verifying calibrated Brier scores (0.0300 mortality / 0.0469 long stay) for clinical risk bands.",
            url: "https://raw.githubusercontent.com/LuckasKings/conecte_sus/main/figuras/fig_calibracao_probabilidade_v5.png"
          },
          {
            title: "Admission Feature Importances",
            caption: "Top clinical intake predictors (Bayesian CID3, age, bed specialty, admission character) with zero post-admission leakage.",
            url: "https://raw.githubusercontent.com/LuckasKings/conecte_sus/main/figuras/fig_importancias_admissao_v5.png"
          }
        ],
        extraLinks: []
      },
      {
        id: "studyathon_2026",
        badge: "RWE · TEAM 03 CORAÇÃO GAUDÉRIO",
        accent: "magenta",
        title: "Study-a-thon 2026",
        subtitle: "The Blind Spot in the SUS Cardiac Budget: RWE & Pharmacoeconomics",
        previewGif: "./assets/preview-studyathon.gif?v=2",
        previewLabel: "LIVE DASHBOARD PREVIEW",
        repoUrl: "https://github.com/LuckasKings/studyathon_2026",
        liveUrl: "https://studyathon-2026-coracao-gauderio.streamlit.app/",
        heroStats: [
          { k: "460,627", v: "Longitudinal Adults" },
          { k: "92.83%", v: "Top-5% Transience" },
          { k: "R$ 921.9M", v: "CV Spend Analyzed" },
          { k: "OR 0.514", v: "CEAF Protection" }
        ],
        summary: "Real-World Evidence (RWE), causal inference, and two-part econometrics investigation across 460,627 Brazilian adults (2022–2025) in the Nexus Cardiometabólico cohort—proving that 92.83% of ultra-high-cost cardiac patients churn every two years while prior outpatient CEAF access cuts critical transitions.",
        highlights: [
          "Tested H1 (Transience): Only 7.17% (1,652 of 23,032) of 2022–2023 Top-5% spenders persisted in 2024–2025; 21,380 new incident entrants drove R$ 550.40M (59.70% of total CV spending) with 79.83% ICU admission.",
          "Tested H2 (Preventive Signal): Baseline CEAF cardioprotective dispensing showed strong protection against Top-5% transition (OR = 0.5144, -2.46 pp; OR = 0.5546 after 27-state fixed effects, p < 0.0001).",
          "Causal & Econometric Rigor: Excluded 6,348 baseline deaths to prevent immortal time bias; balanced I20–I25 (n=93,580) and I50 subgroups via Overlap Weights (max SMD = 0.0000); validated Two-Part Gamma-Log model (Modified Park λ = 1.8449) showing -21.9% conditional spend with prior cardiology visits.",
          "Complete scientific delivery: sub-second DuckDB + Plotly trilingual dashboard, full PICOT manuscript (PDF), and portrait A0 scientific poster."
        ],
        stack: ["Python", "DuckDB", "Overlap Weights (ATO)", "Two-Part GLM (Gamma-Log)", "Logistic Regression", "Plotly", "Streamlit (PT/EN/ES)", "ReportLab / A0 Poster"],
        architectureFlow: [
          "Nexus Cardiometabólico Cohort (2022–2025 · 460,627 adults · 14 ICD-10 CV groups)",
          "Bias Prevention & Ingestion (Excluded 6,348 baseline deaths; SIH deduplicated by atendimento_id)",
          "Econometric & Causal Engine (70/30 Stratified Split · Overlap Weights max SMD=0.0000 · Two-Part GLM)",
          "State Proportionality Sensitivity (27 Brazilian States · Spearman ρ = -0.3938, p = 0.0421)",
          "Deliverables: Anonymous Cubes (<2 MB) → Streamlit App + A0 Poster + PICOT Manuscript"
        ],
        findings: [
          { metric: "92.83% Regression to the Mean", detail: "21,380 new incident entrants consumed R$ 550.40M (59.70% of R$ 921.90M total CV spend), vs. only 7.17% persistent super-utilizers." },
          { metric: "Risk Stratification (n = 437,595)", detail: "Out-of-sample 70/30 Logistic Regression reached AUC-ROC = 0.7059 and Brier = 0.0453 with protective CEAF signal (OR = 0.5144)." },
          { metric: "Two-Part Econometrics (Modified Park λ = 1.8449)", detail: "Prior cardiologist consultation is associated with a 21.9% reduction in conditional positive CV expenditure (exp(β) = 0.7813)." },
          { metric: "27-State Ecological & Fixed-Effects Signal", detail: "Higher state CEAF coverage correlated with lower CV mortality (Spearman ρ = -0.3938, p = 0.0421); individual OR = 0.5546 (p < 0.0001)." }
        ],
        figures: [
          {
            title: "Fig 1 · Pareto & Top-5% Transition Dynamics",
            caption: "Concentrated R$ 921.90M spending distribution and 92.83% turnover into new incident high-cost patients.",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig1_pareto_transicao.png"
          },
          {
            title: "Fig 2 · Forest Plot of Clinical & Preventive Predictors",
            caption: "Odds ratios showing prior CEAF protection (OR 0.5144) vs. frequent UPA visits and baseline risk.",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig2_forest_plot_preditores.png"
          },
          {
            title: "Fig 3 · Pharmacoeconomics by Subgroup (ATO)",
            caption: "Overlap-weighted comparisons (max SMD = 0.0000) across Ischemic Heart Disease (I20–I25) and Heart Failure (I50).",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig3_farmacoeconomia_subgrupos.png"
          },
          {
            title: "Fig 4 · SUS Budget Impact & 27-State Sensitivity",
            caption: "State-by-state outpatient CEAF coverage vs. hospital spend per patient and CV mortality correlation.",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig4_impacto_orcamentario_sus.png"
          }
        ],
        extraLinks: [
          { label: "A0 Scientific Poster (PDF)", url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/poster/poster_studyathon_2026_time03.pdf" },
          { label: "Full PICOT Manuscript (PDF)", url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/docs/entrega_a_evidencia_picot.pdf" }
        ]
      }
    ],
    experienceSection: {
      eyebrow: "~/career_&_academic_log",
      title: "Experience & Academic Formation",
      subtitle: "8+ years delivering measurable operational savings, clinical visibility, and automated analytics across healthcare, logistics, accounting, and banking."
    },
    experience: [
      {
        period: "May 2024 – Present",
        company: "Eficiência Hospitalista",
        role: "Senior Data Analyst (Remote)",
        accent: "cyan",
        current: true,
        bullets: [
          "Built Power BI dashboards & automated reporting cutting insight generation time by 70% and supporting decisions that reduced average hospital stay by up to 3 days.",
          "Created operational bed-management KPIs achieving 100% bed visibility and cutting inter-team communication failures by 45%.",
          "Automated Python + Pandas ETL & data-quality pipelines reducing manual effort by 85% (saving 120 hours/month) and entry errors by 60%.",
          "Led root-cause SQL/Jupyter investigations and 9 process improvements raising clinical protocol adherence by 22%."
        ]
      },
      {
        period: "Oct 2021 – Sep 2023",
        company: "Stefani Transportes",
        role: "Data Analyst Jr/Mid",
        accent: "green",
        current: false,
        bullets: [
          "Engineered a Python batch geospatial distance tool (geopy & geocoding standardization) that cut processing time by 90% and saved R$ 45,000/year.",
          "Optimized SQL Server queries & Power BI pipelines reducing report refresh cycles from 24h to 4h (-70% runtime) and cutting late deliveries by 35%.",
          "Integrated Airflow-scheduled pipelines supporting 15% logistics cost reduction and +12 p.p. vehicle occupancy."
        ]
      },
      {
        period: "Mar 2020 – Aug 2021",
        company: "CG Contadores",
        role: "Junior Data Analyst",
        accent: "magenta",
        current: false,
        bullets: [
          "Automated accounting ETL workflows with Python, Pandas, and SQL, cutting processing time by 60% and reducing monthly close cycles by 8 days.",
          "Implemented automated validation rules detecting 98% of recurring fiscal anomalies and reducing rework by 70%."
        ]
      },
      {
        period: "Jan 2018 – Dec 2019",
        company: "Banrisul",
        role: "Data & BI Intern — Special Businesses",
        accent: "amber",
        current: false,
        bullets: [
          "Automated SQL/Python/VBA reporting workflows cutting generation time by 75% and supporting decisions worth R$ 120,000/year in savings.",
          "Delivered Power BI & DAX dashboards adopted across 10 internal areas (+90% operational transparency) and reduced manual failures by 85%."
        ]
      },
      {
        period: "Jan 2019 – Present",
        company: "Independent",
        role: "Mathematics & Statistics Tutor",
        accent: "cyan",
        current: false,
        bullets: [
          "400+ hours of applied math, statistics, and quantitative exam mentorship with 95% student satisfaction and 85% university entrance pass rate."
        ]
      }
    ],
    education: [
      { degree: "MBA in Data Science & Analytics", school: "USP / Esalq", period: "2025 – 2027 (In Progress)", accent: "cyan" },
      { degree: "B.Sc. in Economics", school: "UFRGS — Federal Univ. of Rio Grande do Sul", period: "2016 – 2024", accent: "green" },
      { degree: "Python Programming (264h)", school: "SENAC RS", period: "2024", accent: "amber" }
    ],
    stackSection: {
      eyebrow: "~/tech_stack",
      title: "Production Toolkit",
      subtitle: "Battle-tested stack across SQL engines, Python pipelines, executive BI, and calibrated ML.",
      groups: [
        { category: "Languages & Query", accent: "cyan", items: ["Python", "SQL (T-SQL / DuckDB / PostgreSQL)", "R", "DAX", "Power Query (M)"] },
        { category: "Data Engineering & QA", accent: "green", items: ["Pandas", "Polars", "Apache Airflow", "Hive Parquet (ZSTD)", "Geopy / Geocoding", "ETL QA Contracts"] },
        { category: "BI & Visualization", accent: "amber", items: ["Power BI", "Streamlit", "Plotly", "Matplotlib", "Excel (Advanced)", "Executive Storytelling"] },
        { category: "ML & Econometrics", accent: "magenta", items: ["LightGBM", "XGBoost", "Scikit-Learn", "Overlap Weights (ATO)", "Two-Part GLM", "Time-Series Forecast"] },
        { category: "Cloud & MLOps", accent: "cyan", items: ["Google Cloud (GCP)", "GitHub Actions", "Champion/Challenger", "Drift Monitoring", "Git"] }
      ]
    },
    cvSection: {
      eyebrow: "~/curriculum_vitae",
      title: "Executive CV & Print Export",
      subtitle: "Need a clean PDF copy for recruiters or ATS systems? Generate a formatted white-background resume in one click.",
      printBtn: "Print / Save as PDF",
      availability: "Porto Alegre, RS · Remote / Hybrid · CLT or Consulting · Portuguese (Native) & English (Fluent/Bilingual)"
    },
    contactSection: {
      eyebrow: "~/uplink",
      title: "Let's Build High-Impact Data Systems",
      subtitle: "Available for Senior Data Analyst, Analytics Engineer, BI Lead, and Health-Tech AI opportunities.",
      copyEmail: "Copy Email",
      copiedToast: "Email copied to clipboard: llcreis@hotmail.com",
      cards: [
        { label: "LinkedIn", value: "linkedin.com/in/lucasleonardodata", url: "https://www.linkedin.com/in/lucasleonardodata/", accent: "cyan" },
        { label: "Email", value: "llcreis@hotmail.com", url: "mailto:llcreis@hotmail.com", accent: "magenta", copyable: true },
        { label: "WhatsApp", value: "+55 (51) 98583-2065", url: "https://wa.me/5551985832065", accent: "green" },
        { label: "GitHub", value: "github.com/LuckasKings", url: "https://github.com/LuckasKings", accent: "amber" }
      ]
    },
    footer: "CONNECTION ACTIVE // LUCKASKINGS.GITHUB.IO · BUILT WITH ZERO-DEPENDENCY TELEMETRY UI"
  },
  pt: {
    langCode: "pt",
    nav: {
      impact: "01.impacto",
      projects: "02.projetos",
      architecture: "03.pipeline",
      experience: "04.trajetoria",
      stack: "05.stack",
      cv: "06.curriculo",
      contact: "07.contato"
    },
    hero: {
      sysLeft: "SYS://DATA-LAB // NO:LUCKASKINGS",
      sysRight: "ONLINE · PORTO ALEGRE, RS",
      whoami: "$ whoami",
      role: "Analista de Dados Sênior · Analytics Engineer · IA em Saúde",
      lead: "+8 anos transformando dados clínicos, financeiros e operacionais fragmentados em pipelines ETL automatizados, ecossistemas de Power BI e sistemas de decisão com Machine Learning calibrado.",
      ctaPrimary: "Explorar Estudos de Caso",
      ctaSecondary: "Imprimir / Salvar CV em PDF",
      ctaContact: "Contato Direto",
      mottoLabel: "MÉTODO DE ENTREGA",
      mottoText: "Exploração de Dados → Modelagem & Automação → Impacto Clínico e de Negócio Acionável"
    },
    kpis: [
      { value: "8+", numeric: 8, suffix: "+", label: "Anos em Dados & BI", sub: "Saúde, Logística & Finanças", accent: "cyan" },
      { value: "120+", numeric: 120, suffix: "+", label: "Dashboards Entregues", sub: "Power BI, DAX & Streamlit", accent: "green" },
      { value: "60+", numeric: 60, suffix: "+", label: "Automações ETL & QA", sub: "Python, SQL, DuckDB & Airflow", accent: "magenta" },
      { value: "38.3M+", numeric: 38.3, suffix: "M+", label: "Internações Modeladas", sub: "27 UFs do Brasil · SIH/SUS", accent: "amber" }
    ],
    impactSection: {
      eyebrow: "~/telemetria_de_impacto",
      title: "Impacto Verificado & Competências Centrais",
      subtitle: "Métricas reais consolidadas em analytics hospitalar, otimização logística e engenharia de dados públicos em saúde.",
      matrixTitle: "MATRIZ DE COMPETÊNCIAS // PRONTIDÃO DE PRODUÇÃO",
      bars: [
        { name: "SQL, DuckDB & Modelagem Dimensional", pct: 96, detail: "T-SQL, PostgreSQL, cubos OLAP DuckDB, tuning (-70% tempo de consulta)", accent: "cyan" },
        { name: "Python ETL, Pandas & Qualidade de Dados", pct: 94, detail: "Ingestão idempotente, deduplicação e checagens QA (-85% esforço manual)", accent: "green" },
        { name: "Power BI, DAX & Storytelling Executivo", pct: 96, detail: "KPIs estratégicos, cockpits hospitalares e BI de autoatendimento", accent: "amber" },
        { name: "ML Clínico, Econometria & MLOps", pct: 88, detail: "LightGBM calibrado, Overlap Weights, GLM Two-Part, Champion/Challenger", accent: "magenta" }
      ]
    },
    architectureSection: {
      eyebrow: "~/pulso_pipeline_dados",
      title: "Arquitetura de Execução Ponta a Ponta",
      subtitle: "Mentalidade de telemetria clínica contínua aplicada da ingestão bruta à decisão executiva e assistencial.",
      waveLabel: "FLUXO DE TELEMETRIA CLÍNICA & CARDIOVASCULAR NO SUS // MLOPS CONTÍNUO",
      nodes: [
        { step: "01. INGESTÃO", tools: "DataSUS FTP · SQL Server · APIs", desc: "Extração paralela idempotente com deduplicação por chave natural e contrato.", accent: "cyan" },
        { step: "02. ENGENHARIA", tools: "Hive Parquet · DuckDB · Python", desc: "Lakehouse particionado ZSTD + cubos OLAP sub-segundo para apps em nuvem.", accent: "green" },
        { step: "03. MODELAGEM", tools: "LightGBM · GLM Two-Part · ATO", desc: "Calibração na admissão, monitor de drift clínico e ponderação causal.", accent: "magenta" },
        { step: "04. IMPACTO", tools: "Streamlit · Power BI · 300-DPI", desc: "Cockpits trilíngues ao vivo, pôsteres A0 e alertas acionáveis de leito.", accent: "amber" }
      ]
    },
    projectsSection: {
      eyebrow: "~/estudos_de_caso",
      title: "Projetos Robustos em Dados & IA em Saúde",
      subtitle: "Clique em qualquer estudo de caso para inspecionar arquitetura, benchmarks reais de modelos e figuras científicas 300-DPI.",
      inspectBtn: "Abrir Estudo de Caso",
      liveBtn: "App Streamlit ao Vivo",
      repoBtn: "Repositório GitHub",
      expandHint: "Clique para ampliar",
      modalTabs: {
        overview: "Visão Geral & Impacto",
        architecture: "Arquitetura",
        benchmarks: "Benchmarks & Achados",
        figures: "Figuras 300-DPI"
      },
      outcomesLabels: {
        mortality: "Óbito Intra-hospitalar",
        longStay: "Longa Permanência (≥ 15 dias)"
      }
    },
    projects: [
      {
        id: "conecte_sus",
        badge: "MLOPS ATIVO · CONTÍNUO V6",
        accent: "cyan",
        title: "Conecte SUS",
        subtitle: "Lakehouse Nacional SIH/SUS, Epidemiologia & IA Clínica Hospitalar",
        previewGif: "./assets/preview-conecte-sus.gif?v=2",
        previewLabel: "PRÉVIA DO DASHBOARD",
        repoUrl: "https://github.com/LuckasKings/conecte_sus",
        liveUrl: "https://contecte-sus-lucasleodata.streamlit.app/",
        heroStats: [
          { k: "38.306.556", v: "Internações Únicas" },
          { k: "0.9107", v: "ROC-AUC Óbito" },
          { k: "888", v: "Partições Hive ZSTD" },
          { k: "27 UFs", v: "Cobertura Nacional" }
        ],
        summary: "Plataforma contínua ponta a ponta de Engenharia de Dados e IA Clínica sobre todos os microdados públicos do SIH/SUS (2024–2026), com cubo OLAP DuckDB de 11,81 MB, modelagem ética apenas com variáveis da admissão e governança MLOps quinzenal Champion vs. Challenger.",
        highlights: [
          "Ataca dois gargalos críticos na admissão hospitalar: sinalização de Longa Permanência (15+ dias) para desospitalização precoce e risco de Óbito Intra-hospitalar para priorização de UTI.",
          "Desacoplamento ético e zero vazamento: raça/cor e mês permanecem na Aba 1 para auditoria de equidade, enquanto a inferência usa estritamente 9 variáveis conhecidas na entrada.",
          "Deploy híbrido em nuvem: 38,31M de linhas compactadas em cubo DuckDB de 11,81 MB + amostra estratificada de 30k casos sincronizados via GitHub Releases.",
          "Pipeline quinzenal automático no GitHub Actions (dias 5 e 20) monitora drift clínico (60k casos recentes) e só promove novo Champion sem regressão nos desfechos."
        ],
        stack: ["Python 3.11+", "DuckDB", "LightGBM V6", "XGBoost", "Scikit-Learn", "Hive Parquet (ZSTD)", "Streamlit (PT/EN/ES)", "Plotly", "GitHub Actions"],
        architectureFlow: [
          "DataSUS FTP Oficial (888+ partições · 2024/01–2026/09 · 27 Estados)",
          "Ingestão Paralela Idempotente → Lakehouse Parquet Hive ZSTD (38,31M linhas)",
          "Motor Híbrido DuckDB → Cubo Multi-Ano (11,81 MB) + Amostra Enfermaria (30k)",
          "MLOps Contínuo V6 → Monitor de Drift (60k) + Champion/Challenger + Gráficos 300-DPI",
          "App Streamlit Trilíngue em 6 Abas (Epidemiologia, Qualidade, IA, Cockpit, Dicionário, Arquitetura)"
        ],
        benchmarks: {
          note: "Holdout temporal cego (300.000 casos) após 2,4M de linhas de treino — LightGBM Contínuo V6 promovido a Champion sem regressões nos dois desfechos.",
          mortality: [
            { model: "LightGBM V6 (Champion)", roc: 0.9107, pr: 0.3089, brier: 0.0300, sens: "89,55%", spec: "77,49%", winner: true },
            { model: "XGBoost", roc: 0.9100, pr: 0.3099, brier: 0.0300, sens: "89,14%", spec: "77,86%", winner: false },
            { model: "Regressão Logística", roc: 0.8988, pr: 0.2908, brier: 0.0305, sens: "88,68%", spec: "75,90%", winner: false },
            { model: "Random Forest", roc: 0.8967, pr: 0.2723, brier: 0.0308, sens: "89,06%", spec: "75,14%", winner: false }
          ],
          longStay: [
            { model: "LightGBM V6 (Champion)", roc: 0.8447, pr: 0.3493, brier: 0.0469, sens: "83,74%", spec: "67,78%", winner: true },
            { model: "XGBoost", roc: 0.8432, pr: 0.3483, brier: 0.0470, sens: "83,04%", spec: "68,10%", winner: false },
            { model: "Random Forest", roc: 0.8271, pr: 0.3236, brier: 0.0477, sens: "82,36%", spec: "65,80%", winner: false },
            { model: "Regressão Logística", roc: 0.8226, pr: 0.3169, brier: 0.0481, sens: "82,19%", spec: "65,13%", winner: false }
          ]
        },
        figures: [
          {
            title: "Curvas ROC & Precision-Recall (V5/V6)",
            caption: "Comparativo temporal entre Regressão Logística, Random Forest, XGBoost e LightGBM calibrado.",
            url: "https://raw.githubusercontent.com/LuckasKings/conecte_sus/main/figuras/fig_roc_pr_curvas_v5.png"
          },
          {
            title: "Calibração Isotônica de Probabilidades",
            caption: "Diagramas de confiabilidade comprovando Brier calibrado (0,0300 óbito / 0,0469 longa permanência).",
            url: "https://raw.githubusercontent.com/LuckasKings/conecte_sus/main/figuras/fig_calibracao_probabilidade_v5.png"
          },
          {
            title: "Importância das Variáveis na Admissão",
            caption: "Principais preditores clínicos na entrada (CID3 Bayesiano, idade, especialidade, caráter) sem vazamento pós-admissão.",
            url: "https://raw.githubusercontent.com/LuckasKings/conecte_sus/main/figuras/fig_importancias_admissao_v5.png"
          }
        ],
        extraLinks: []
      },
      {
        id: "studyathon_2026",
        badge: "RWE · TIME 03 CORAÇÃO GAUDÉRIO",
        accent: "magenta",
        title: "Study-a-thon 2026",
        subtitle: "O Ponto Cego no Orçamento Cardíaco do SUS: RWE & Farmacoeconomia",
        previewGif: "./assets/preview-studyathon.gif?v=2",
        previewLabel: "PRÉVIA DO DASHBOARD",
        repoUrl: "https://github.com/LuckasKings/studyathon_2026",
        liveUrl: "https://studyathon-2026-coracao-gauderio.streamlit.app/",
        heroStats: [
          { k: "460.627", v: "Adultos na Coorte" },
          { k: "92,83%", v: "Rotatividade Top 5%" },
          { k: "R$ 921,9M", v: "Gasto CV Analisado" },
          { k: "OR 0,514", v: "Proteção CEAF" }
        ],
        summary: "Investigação de Evidência de Mundo Real (RWE), inferência causal e econometria em duas partes sobre 460.627 adultos (2022–2025) na coorte Nexus Cardiometabólico — provando 92,83% de regressão à média no Top 5% de gastos e o efeito protetor do acesso prévio ao CEAF no SUS.",
        highlights: [
          "Hipótese H1 (Transitoriedade): Apenas 7,17% (1.652 de 23.032) dos superutilizadores de 2022–2023 permaneceram no Top 5% em 2024–2025; 21.380 novos entrantes consumiram R$ 550,40M (59,70% do gasto CV) com 79,83% de internação em UTI.",
          "Hipótese H2 (Sinal Preventivo): Dispensação prévia de cardioprotetores no CEAF reduziu a transição ao Top 5% (OR = 0,5144, -2,46 p.p.; OR = 0,5546 ajustado por efeitos fixos das 27 UFs, p < 0,0001).",
          "Rigor Causal & Econométrico: Exclusão de 6.348 óbitos de baseline contra viés de tempo imortal; balanceamento via Overlap Weights (max SMD = 0,0000) em I20–I25 (n=93.580) e I50; modelo Two-Part Gamma-Log (Park λ = 1,8449) apontando -21,9% no gasto condicional com consulta prévia.",
          "Entregáveis completos: painel interativo DuckDB + Plotly em 3 idiomas, manuscrito PICOT completo (PDF) e pôster científico A0."
        ],
        stack: ["Python", "DuckDB", "Overlap Weights (ATO)", "GLM Two-Part (Gamma-Log)", "Regressão Logística", "Plotly", "Streamlit (PT/EN/ES)", "Pôster Científico A0"],
        architectureFlow: [
          "Coorte Nexus Cardiometabólico (2022–2025 · 460.627 adultos · 14 grupos CID-10 CV)",
          "Prevenção de Viés & Ingestão (Exclusão de 6.348 óbitos baseline; SIH deduplicado por atendimento_id)",
          "Motor Econométrico & Causal (Split 70/30 · Overlap Weights max SMD=0,0000 · GLM Two-Part)",
          "Sensibilidade por UF (27 Estados · Spearman ρ = -0,3938, p = 0,0421)",
          "Entregáveis: Cubos Anônimos (<2 MB) → App Streamlit + Pôster A0 + Manuscrito PICOT"
        ],
        findings: [
          { metric: "92,83% de Regressão à Média", detail: "21.380 novos entrantes incidentes consumiram R$ 550,40M (59,70% dos R$ 921,90M totais), contra apenas 7,17% de persistentes." },
          { metric: "Estratificação de Risco (n = 437.595)", detail: "Regressão logística out-of-sample (70/30) obteve AUC-ROC = 0,7059 e Brier = 0,0453 com sinal protetor do CEAF (OR = 0,5144)." },
          { metric: "Econometria Two-Part (Park λ = 1,8449)", detail: "Consulta prévia em cardiologia associou-se a redução de 21,9% no gasto condicional positivo (exp(β) = 0,7813)." },
          { metric: "Sinal Ecológico & Efeitos Fixos (27 UFs)", detail: "Maior cobertura estadual de CEAF correlacionou-se com menor mortalidade CV (Spearman ρ = -0,3938, p = 0,0421); OR individual = 0,5546." }
        ],
        figures: [
          {
            title: "Fig 1 · Pareto & Dinâmica de Transição Top 5%",
            caption: "Concentração de R$ 921,90M e rotatividade de 92,83% para novos entrantes incidentes de alto custo.",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig1_pareto_transicao.png"
          },
          {
            title: "Fig 2 · Forest Plot de Preditores Clínicos",
            caption: "Razões de chance destacando a proteção do CEAF (OR 0,5144) frente a idas frequentes à UPA.",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig2_forest_plot_preditores.png"
          },
          {
            title: "Fig 3 · Farmacoeconomia por Subgrupo (ATO)",
            caption: "Comparações balanceadas por Overlap Weights (max SMD = 0,0000) em Doença Isquêmica (I20–I25) e IC (I50).",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig3_farmacoeconomia_subgrupos.png"
          },
          {
            title: "Fig 4 · Impacto Orçamentário & Sensibilidade nas 27 UFs",
            caption: "Cobertura ambulatorial do CEAF versus gasto hospitalar por paciente e mortalidade CV nos estados.",
            url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/figures/fig4_impacto_orcamentario_sus.png"
          }
        ],
        extraLinks: [
          { label: "Pôster Científico A0 (PDF)", url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/reports/poster/poster_studyathon_2026_time03.pdf" },
          { label: "Manuscrito PICOT Completo (PDF)", url: "https://raw.githubusercontent.com/LuckasKings/studyathon_2026/main/docs/entrega_a_evidencia_picot.pdf" }
        ]
      }
    ],
    experienceSection: {
      eyebrow: "~/trajetoria_e_formacao",
      title: "Experiência Profissional & Formação",
      subtitle: "+8 anos gerando economia operacional mensurável, visibilidade hospitalar e automação analítica em saúde, logística, contabilidade e bancos."
    },
    experience: [
      {
        period: "Mai/2024 – Atual",
        company: "Eficiência Hospitalista",
        role: "Analista de Dados Sênior (Remoto)",
        accent: "cyan",
        current: true,
        bullets: [
          "Implementação de dashboards em Power BI e automação de relatórios que reduziram o tempo de geração de insights em 70% e apoiaram redução de até 3 dias na internação média.",
          "Criação de indicadores operacionais que ampliaram a visibilidade de leitos em 100% e reduziram falhas de comunicação em 45%.",
          "Automação de rotinas ETL e qualidade de dados em Python/Pandas reduzindo o esforço manual em 85% (120h/mês liberadas) e erros de lançamento em 60%.",
          "Investigações de causa raiz em SQL/Jupyter e 9 mudanças processuais com +22% na aderência a protocolos clínicos."
        ]
      },
      {
        period: "Out/2021 – Set/2023",
        company: "Stefani Transportes",
        role: "Analista de Dados Júnior/Pleno",
        accent: "green",
        current: false,
        bullets: [
          "Desenvolvimento de ferramenta em Python (geopy e geocoding) para cálculo em lote de distâncias reduzindo o tempo em 90% e gerando economia de R$ 45.000/ano.",
          "Otimização de consultas SQL Server e Power BI reduzindo atualização de relatórios de 24h para 4h (-70% tempo de execução) e entregas atrasadas em 35%.",
          "Pipelines integrados com Airflow apoiando redução de 15% nos custos logísticos e +12 p.p. na ocupação de veículos."
        ]
      },
      {
        period: "Mar/2020 – Ago/2021",
        company: "CG Contadores",
        role: "Analista de Dados Júnior",
        accent: "magenta",
        current: false,
        bullets: [
          "Automação de rotinas contábeis em Python, Pandas e SQL reduzindo o processamento em 60% e encurtando o fechamento mensal em 8 dias.",
          "Checagens automatizadas detectando 98% das anomalias fiscais recorrentes e reduzindo retrabalho em 70%."
        ]
      },
      {
        period: "Jan/2018 – Dez/2019",
        company: "Banrisul",
        role: "Estagiário Dados & BI — Negócios Especiais",
        accent: "amber",
        current: false,
        bullets: [
          "Automação de relatórios em SQL/Python/Excel reduzindo o tempo de geração em 75% e apoiando decisões com economia de R$ 120.000/ano.",
          "Dashboards em Power BI e DAX adotados em 10 áreas (+90% transparência) e redução de 85% em falhas manuais."
        ]
      },
      {
        period: "Jan/2019 – Atual",
        company: "Autônomo",
        role: "Professor Particular de Matemática e Estatística",
        accent: "cyan",
        current: false,
        bullets: [
          "Mais de 400 horas de aulas e mentorias quantitativas com índice de satisfação de 95% e aprovação em 85% dos vestibulares acompanhados."
        ]
      }
    ],
    education: [
      { degree: "MBA em Data Science & Analytics", school: "USP / Esalq", period: "2025 – 2027 (Em andamento)", accent: "cyan" },
      { degree: "Bacharelado em Ciências Econômicas", school: "UFRGS", period: "2016 – 2024", accent: "green" },
      { degree: "Programação de Computadores em Python (264h)", school: "SENAC RS", period: "2024", accent: "amber" }
    ],
    stackSection: {
      eyebrow: "~/stack_tecnologica",
      title: "Stack de Produção",
      subtitle: "Conjunto consolidado em bancos SQL, pipelines Python, BI executivo e Machine Learning calibrado.",
      groups: [
        { category: "Linguagens & Consulta", accent: "cyan", items: ["Python", "SQL (T-SQL / DuckDB / PostgreSQL)", "R", "DAX", "Power Query (M)"] },
        { category: "Engenharia & Qualidade", accent: "green", items: ["Pandas", "Polars", "Apache Airflow", "Hive Parquet (ZSTD)", "Geopy / Geocoding", "Contratos de QA"] },
        { category: "BI & Visualização", accent: "amber", items: ["Power BI", "Streamlit", "Plotly", "Matplotlib", "Excel Avançado", "Storytelling Executivo"] },
        { category: "ML & Econometria", accent: "magenta", items: ["LightGBM", "XGBoost", "Scikit-Learn", "Overlap Weights (ATO)", "GLM Two-Part", "Séries Temporais"] },
        { category: "Cloud & MLOps", accent: "cyan", items: ["Google Cloud (GCP)", "GitHub Actions", "Champion/Challenger", "Monitor de Drift", "Git"] }
      ]
    },
    cvSection: {
      eyebrow: "~/curriculum_vitae",
      title: "Currículo Executivo & Exportação PDF",
      subtitle: "Precisa de uma cópia limpa para recrutadores ou sistemas ATS? Gere a versão formatada em fundo branco com um clique.",
      printBtn: "Imprimir / Salvar CV em PDF",
      availability: "Porto Alegre, RS · Remoto / Híbrido · CLT ou Consultoria · Português (Nativo) e Inglês (Avançado/Bilíngue)"
    },
    contactSection: {
      eyebrow: "~/contato_direto",
      title: "Vamos Construir Sistemas de Dados de Alto Impacto",
      subtitle: "Disponível para atuação como Analista de Dados Sênior, Analytics Engineer, Especialista de BI ou IA Aplicada à Saúde.",
      copyEmail: "Copiar E-mail",
      copiedToast: "E-mail copiado: llcreis@hotmail.com",
      cards: [
        { label: "LinkedIn", value: "linkedin.com/in/lucasleonardodata", url: "https://www.linkedin.com/in/lucasleonardodata/", accent: "cyan" },
        { label: "E-mail", value: "llcreis@hotmail.com", url: "mailto:llcreis@hotmail.com", accent: "magenta", copyable: true },
        { label: "WhatsApp", value: "+55 (51) 98583-2065", url: "https://wa.me/5551985832065", accent: "green" },
        { label: "GitHub", value: "github.com/LuckasKings", url: "https://github.com/LuckasKings", accent: "amber" }
      ]
    },
    footer: "CONEXÃO ATIVA // LUCKASKINGS.GITHUB.IO · INTERFACE DE TELEMETRIA SEM DEPENDÊNCIAS"
  }
};
