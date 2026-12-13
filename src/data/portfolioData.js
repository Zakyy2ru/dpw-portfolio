export const profileData = {
  brand: "DPW.",
  name: "Dzaky Putra Wahyudi",
  avatar: "/projects/profile-dzaky.png",
  status: "OPEN TO WORK",
  headlineTop: "Junior Full-Stack",
  headlineAccent: "Web Developer.",
  role: "Informatics Graduate • Web Development & System Analysis",
  bio: "As a recent Informatics graduate from Universitas Gunadarma, I am passionate about building end-to-end web applications, structured database systems, and data-driven solutions. With hands-on academic and personal project experience across full-stack development, system analysis, and machine learning, I am eager to grow, adapt quickly, and contribute to a collaborative engineering team.",
  pillars: [
    "Full-Stack Web Development",
    "System Analysis & Database Design",
    "Machine Learning & Data Modeling",
    "Functional & Quality Testing",
  ],
  email: "dzaky7205@gmail.com",
  whatsapp: "https://wa.me/6287750598859?text=Halo%20Dzaky,%20saya%20melihat%20portfolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi.",
  github: "https://github.com/Zakyy2ru",
  linkedin: "https://linkedin.com/in/dzaky-putra-wahyudi-62196943a",
  cvFiles: {
    en: "/CV_Dzaky_Putra_Wahyudi_EN.pdf",
    id: "/CV_Dzaky_Putra_Wahyudi_ID.pdf",
  },
};

export const projectsData = [
  {
    id: "kopi-ruang-pos",
    number: "01",
    isNew: true,
    category: "FULL-STACK / CAFE POS & QR ORDER",
    title: "Kopi & Ruang — Cafe POS & QR Self-Order",
    shortDesc:
      "A full-stack café Point of Sale, QR table self-ordering, and real-time kitchen queue web application built with Next.js, TypeScript, Prisma ORM, and cloud MySQL.",
    fullDesc:
      "Designed and built an end-to-end café operational platform unifying three connected workflows: mobile-first QR table self-ordering for customers (with drink customization, 10% PB1 tax calculation, and QRIS/cashier payment choices), a PIN-protected Cashier POS terminal with active shift and stock management, and a real-time Kitchen Display & Live Queue board powered by Server-Sent Events (SSE). Deployed on Vercel with an Aiven cloud MySQL database.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma ORM", "MySQL", "SSE"],
    images: [
      "/projects/kopi-ruang-pos.png",
      "/projects/kopi-ruang-menu.png",
      "/projects/kopi-ruang-custom.png",
    ],
    portraitSlides: [1, 2],
    invertImage: false,
    githubUrl: "https://github.com/Zakyy2ru/kopi-ruang-app",
    liveDemoUrl: "https://kopi-ruang-app.vercel.app",
    metrics: [
      { label: "Order Channels", value: "QR Self-Order & POS" },
      { label: "Realtime Sync", value: "Server-Sent Events" },
      { label: "Cloud Stack", value: "Vercel + Aiven MySQL" },
    ],
    highlights: [
      "Built a mobile-first QR table ordering experience supporting ice/sugar customization, automatic 10% PB1 tax calculation, and live table status updates.",
      "Engineered a PIN-authenticated Cashier POS terminal with active shift tracking, inventory deduction, and menu/stock management.",
      "Implemented a real-time Kitchen Display System (KDS) and Live Queue ticker synchronized via Server-Sent Events (SSE) with atomic Prisma database transactions.",
    ],
  },
  {
    id: "zk-fotocopy-pos",
    number: "02",
    isNew: true,
    category: "FULL-STACK / RETAIL POS & INVENTORY",
    title: "ZK FOTOCOPY — Retail Inventory & POS System",
    shortDesc:
      "A production retail inventory and Point of Sale web application featuring multi-unit stock conversion, camera barcode scanning, ExcelJS bulk import/export, PIN role access, and 57mm thermal receipt printing.",
    fullDesc:
      "Built and deployed a production web-based Point of Sale (POS) and inventory management platform for a retail stationery and copy shop. The system unifies an Owner dashboard for multi-unit inventory management (Pcs, Lusin, Gross, Box, Dus, Roll), low-stock warnings, and ExcelJS bulk upserts with a mobile-first Cashier terminal supporting camera barcode scanning, automatic unit-to-piece stock deduction, and 57mm ESC/POS & Bluetooth thermal receipt printing.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma ORM", "PostgreSQL", "ExcelJS", "ZXing Barcode"],
    images: [
      "/projects/zk-fotocopy-inventori.png",
      "/projects/zk-fotocopy-kasir.jpeg",
      "/projects/zk-fotocopy-checkout.jpeg",
    ],
    portraitSlides: [1, 2],
    invertImage: false,
    githubUrl: "",
    liveDemoUrl: "",
    metrics: [
      { label: "Unit Conversion", value: "6 Packaging Tiers" },
      { label: "Access Control", value: "Owner & Staff PIN" },
      { label: "Receipt Output", value: "57mm ESC/POS" },
    ],
    highlights: [
      "Engineered a multi-unit inventory and cashier engine supporting Pcs, Lusin, Gross, Box, Dus, and Roll pricing with atomic base-unit stock deduction upon checkout.",
      "Integrated browser-based camera barcode scanning (ZXing & html5-qrcode) alongside Role-Based Access Control (RBAC) via PIN login separating Owner controls from mobile Cashier operations.",
      "Built bulk Excel product import/export using ExcelJS with supplier autocomplete memory, proactive low-stock alerts, and direct 57mm thermal receipt generation.",
    ],
  },
  {
    id: "valorant-role-recommender",
    number: "03",
    category: "MACHINE LEARNING / WEB APP",
    title: "Valorant Role Recommender",
    shortDesc:
      "An undergraduate thesis web application that recommends optimal Valorant agent roles using 9 competitive player metrics and side-by-side KNN vs Random Forest model comparison.",
    fullDesc:
      "Built as an Informatics undergraduate thesis project at Universitas Gunadarma. The system evaluates 9 competitive statistics from Tracker.gg (KDA, Winrate, ACS, Kills/Round, Assists/Round, Deaths/Round, First Blood/Round, Headshot %, and Clutch %) to classify players into Duelist, Initiator, Controller, or Sentinel roles with interactive radar chart visualization and an admin tournament management panel.",
    techStack: ["Python", "Flask", "Scikit-Learn", "MySQL"],
    images: [
      "/projects/valorant-homepage.png",
      "/projects/valorant-statistik.png",
      "/projects/valorant-recommender.png",
    ],
    invertImage: false,
    githubUrl: "https://github.com/Zakyy2ru/valorant-role-analisis",
    liveDemoUrl: "",
    metrics: [
      { label: "KNN Test Accuracy", value: "96.67%" },
      { label: "Input Parameters", value: "9 Metrics" },
      { label: "Models Evaluated", value: "KNN, RF & Autoencoder" },
    ],
    highlights: [
      "Trained and benchmarked K-Nearest Neighbors (K=5) and Random Forest models on 100 Tracker.gg player match records, plus Autoencoder feature extraction experiments.",
      "Built an interactive player profiling dashboard displaying a 9-axis radar chart, AI confidence score, role characteristics, and specific agent recommendations.",
      "Implemented role-based authentication and a Strategic Command admin dashboard (VALOADMIN) to manage VCT tournament updates and registered users.",
    ],
  },
  {
    id: "zkcell-pos-ppob",
    number: "04",
    category: "FULL-STACK / POS & PPOB",
    title: "ZKCELL Counter System",
    shortDesc:
      "A real-time Point of Sale and PPOB operational platform for cellular counters, featuring cashier shift cash reconciliation, QRIS webhook simulation, and Digiflazz integration.",
    fullDesc:
      "Designed and engineered an end-to-end counter operational system separating Cashier and Owner workflows. Supports mobile top-ups, PLN electricity tokens, bill payments, e-wallets, and bank transfers with real-time Socket.io status tracking, idempotent transaction safeguards, and automated profit reporting.",
    techStack: ["React", "Node.js", "MySQL", "Socket.io"],
    images: [
      "/projects/zkcell-pos.png",
      "/projects/zkcell-co.png",
      "/projects/zkcell-laporan.png",
    ],
    invertImage: false,
    githubUrl: "https://github.com/Zakyy2ru/zkcell-pos-ppob",
    liveDemoUrl: "",
    metrics: [
      { label: "Catalog Items", value: "51 Services" },
      { label: "Checkout Flow", value: "3-Step POS" },
      { label: "Realtime Sync", value: "REST + Socket.io" },
    ],
    highlights: [
      "Engineered cashier shift management requiring initial drawer cash input and physical cash reconciliation before closing shifts.",
      "Built a 3-step checkout pipeline supporting both Cash and automatic QRIS payments with webhook verification and printable digital receipts.",
      "Developed Owner analytics tracking 7-day revenue trends, gross profit margins, agent balance thresholds, and API integration health (Digiflazz & Payment Gateway).",
    ],
  },
  {
    id: "edugrade-eraport",
    number: "05",
    category: "FULL-STACK / ACADEMIC SAAS",
    title: "EduGrade E-Raport",
    shortDesc:
      "A redesigned multi-role academic grade management and digital report card platform featuring real-time weighted score calculation, interactive analytics, and formatted PDF transcripts.",
    fullDesc:
      "Developed and redesigned a modern SaaS-inspired academic information system serving Administrators, Subject Teachers, and Students. Automates weighted final grade computation (30% Assignment, 30% Midterm, 40% Final Exam) with live score previews, Chart.js performance analytics, role-specific dashboards, and formatted ReportLab PDF grade reports.",
    techStack: ["Python", "Flask", "MySQL", "JavaScript", "Chart.js", "ReportLab"],
    images: [
      "/projects/edugrade-log.png",
      "/projects/edugrade-dash.png",
      "/projects/edugrade-eraport.png",
    ],
    invertImage: false,
    githubUrl: "https://github.com/Zakyy2ru/edugrade-eraport",
    liveDemoUrl: "",
    metrics: [
      { label: "User Portals", value: "Admin, Guru, Siswa" },
      { label: "Grading Formula", value: "30% / 30% / 40%" },
      { label: "PDF Reporting", value: "ReportLab A4" },
    ],
    highlights: [
      "Redesigned the entire interface into a cohesive 15-template multi-role SaaS workspace separating Admin master CRUD, Teacher grading workflows, and Student report card views.",
      "Built an interactive Teacher grading interface with real-time weighted score calculation (30% Assignment + 30% Midterm + 40% Final Exam), instant KKM 70 pass/fail previews, and Chart.js weight visualizations.",
      "Engineered automated A4 PDF transcript generation using ReportLab featuring class KPI summaries, pass rate statistics, color-coded status badges, and teacher signature blocks.",
    ],
  },
  {
    id: "school-company-profile",
    number: "06",
    category: "SYSTEM ANALYSIS / DATABASE DESIGN",
    title: "School Company Profile & PPDB Portal",
    shortDesc:
      "System architecture modeling and relational database design for a school company profile and online student admission (PPDB) web portal.",
    fullDesc:
      "Served as a System Analyst responsible for modeling system behavior and designing the underlying relational database for a School Company Profile and Online Student Admission (PPDB) portal. Translated functional requirements into structured navigation hierarchies, behavioral and structural UML diagrams, and normalized database table specifications for both public visitors and school administrators.",
    techStack: ["UML", "Class Diagram", "Activity Diagram", "Database Design", "SQL"],
    images: [
      "/projects/school-system-analysis.png",
      "/projects/school-usecase.png",
      "/projects/school-activity.png",
    ],
    invertImage: true,
    githubUrl: "https://github.com/Zakyy2ru/school-company-profile",
    liveDemoUrl: "",
    metrics: [
      { label: "UML ARTIFACTS", value: "12+ Diagrams" },
      { label: "DATABASE SCHEMA", value: "8 Core Tables" },
      { label: "USER ROLES", value: "Public & Admin" },
    ],
    highlights: [
      "Mapped end-to-end User and Administrator Navigation Structures covering school profile, PPDB admissions, news, gallery, alumni, and student growth charts.",
      "Authored Use Case Diagrams, Class Diagrams, and 10+ Activity Diagrams detailing public browsing workflows and admin content management modules.",
      "Designed an 8-table relational database schema (admin, visi_misi, struktur_guru, ppdb, berita, galeri, alumni, grafik_murid) with complete data types, constraints, and primary keys.",
    ],
  },
];

export const skillsData = [
  {
    category: "Backend",
    icon: "Terminal",
    items: ["Python", "Flask", "FastAPI", "Node.js", "PHP", "REST API"],
  },
  {
    category: "Frontend",
    icon: "Code2",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Database & DevOps",
    icon: "Database",
    items: ["MySQL", "SQLite", "Prisma ORM", "Docker", "Git", "Socket.io"],
  },
  {
    category: "System Analysis",
    icon: "GitBranch",
    items: ["Requirements", "UML", "Flowchart", "Database Design", "Figma", "Blackbox Test"],
  },
];

export const achievementsData = [
  {
    year: "2022 - 2026",
    category: "ACADEMIC MILESTONE",
    title: "Bachelor of Informatics (S.Kom) — GPA 3.59 / 4.00",
    organization: "Universitas Gunadarma",
    description:
      "Completed undergraduate studies with a thesis on machine learning classification for Valorant player role recommendation, bridging data modeling with full-stack Flask deployment.",
  },
  {
    year: "2026",
    category: "NATIONAL CERTIFICATION (BNSP)",
    title: "Certified Competency in Programmer (Occupation of Programmer)",
    organization: "Badan Nasional Sertifikasi Profesi (BNSP) • LSP Universitas Gunadarma",
    credentialId: "Reg. No. TIK.705.02007.2026 (Valid until July 2029)",
    credentialUrl: "/sertifikat-bnsp.pdf",
    description:
      "Certified competent across 9 SKKNI competency units: structured & object-oriented programming, database access implementation, coding best practices, code documentation, debugging, and unit testing.",
  },
  {
    year: "2022 – 2026",
    category: "TECHNICAL TRAINING",
    title: "Technical Workshops & Database Administration Training",
    organization: "Universitas Gunadarma (LePKom)",
    credentialId: "9 Certified Workshops",
    credentialLabel: "View Certificates (Drive)",
    credentialUrl: "https://drive.google.com/drive/folders/1mvszNgI0muEIO76H4oog2XmAgGloVqXr?usp=sharing",
    description:
      "Completed intensive technical training covering Application Implementation & Development, JavaScript Programming Fundamentals, Enterprise Resource Planning (ERP) Fundamentals, and relational database administration with Oracle & SQL Server (Beginner to Intermediate).",
  },
 {
    year: "2024 – 2025",
    category: "TEAM & LEADERSHIP",
    title: "Collegiate Valorant Player & Tournament Medalist",
    organization: "UKM Esports Universitas Gunadarma",
    credentialId: "4 Verified Certificates (Selection & Podiums)",
    credentialLabel: "View Certificates (Drive)",
    credentialUrl: "https://drive.google.com/drive/folders/1DzDCD0ehSoQgYZRA0IYtvfIUAzS4hI08?usp=sharing",
    description:
      "Selected as an official Valorant roster player for UKM Esports Universitas Gunadarma, securing 2nd Place at Liga E-Sport PKN STAN 2025 and 3rd Place at Eclipse Valorant Tournament. Also formed and led a peer squad as In-Game Leader (IGL) to win 1st Place at the Informatics Department's HIMTI Cup 2024–2025.",
  },
];