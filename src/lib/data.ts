/**
 * Central content for the portfolio. Section components are presentational —
 * all verified copy, links, and figures live here.
 */

export const PROFILE = {
  name: "Yasmini Gyawali",
  firstName: "Yasmini",
  lastName: "Gyawali",
  intro:
    "I'm a computer engineer working at the intersection of deep learning research and full-stack software engineering. I've contributed to developing a Nepali Sign Language recognition dataset and training vision models for sign recognition. I also build and maintain production-grade, multi-tenant software systems.",
  email: "gyawaliyasmini246@gmail.com",
  resumeUrl: "/Yasmini-Gyawali-Resume.pdf",
  socials: {
    github: "https://github.com/Yashi2002",
    linkedin: "https://www.linkedin.com/in/yasmini-gyawali-3b4a7b219/",
    researchgate: "https://www.researchgate.net/",
  },
} as const;

export const MASTHEAD = {
  discipline: "Computer Engineer",
  location: "Kathmandu, Nepal",
  coordinates: "27.7172° N · 85.3240° E",
  license: "NEC Reg. 94751",
  edition: "Vol. 04 · 2026",
} as const;

export const MARQUEE_ITEMS = [
  "Deep Learning Research",
  "Computer Vision",
  "Maritime Informatics",
  "Geospatial Intelligence",
  "Multi-Tenant Architecture",
  "Nepali Sign Language Recognition",
  "InJET / KEC Journal",
  "Kathmandu, Nepal",
] as const;

/* ----------------------------- Opening figures ----------------------------- */
export const FIGURES = [
  { value: "53", unit: "K", label: "Images in the NSL dataset" },
  { value: "92", unit: "%", label: "Letter-level ViT accuracy" },
  { value: "46", unit: "", label: "Games on one shared engine" },
  { value: "AWS", unit: "", label: "Certified Cloud Practitioner" },
] as const;

/* ----------------------------- Projects ----------------------------- */
export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  edition: string;
  name: string;
  year: string;
  discipline: string;
  tagline: string;
  featured?: boolean;
  context: string;
  approach: string;
  architecture: string;
  impact: string;
  role: string;
  metrics: Metric[];
  tech: string[];
  links: { label: string; href: string }[];
  image?: string;
  imageFit?: "cover" | "contain";
  imageCredit?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "nsl",
    edition: "Case Study I",
    name: "Nepali Sign Language Recognition",
    year: "2024",
    discipline: "Deep Learning · Computer Vision",
    tagline:
      "End-to-end computer vision and speech synthesis bridging communication for Nepal's Deaf community.",
    featured: true,
    context:
      "Nepali Sign Language is a low-resource visual language with limited public training data and few accessible recognition tools. Building reliable recognition required assembling structured visual data alongside architectures capable of handling hand-shape nuance and lighting variation.",
    approach:
      "Contributed to curating a dataset of approximately 53,000 images spanning 59 gesture classes (36 consonants and 23 words). Applied image preprocessing, grayscale conversion, and data augmentation to train and compare Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs), pairing MediaPipe hand tracking and OpenCV into a real-time inference loop.",
    architecture:
      "Camera Stream → MediaPipe Hand Topology → Grayscale & Augmentation → Vision Transformer Patch Attention → Word Assembly → Vocoder Text-to-Speech.",
    impact:
      "Reported 92% letter-recognition accuracy and 98% word-recognition accuracy across the 59 classes. Accepted and in press at InJET / KEC Journal.",
    role: "Researcher & computer-vision engineer — contributed to dataset curation, CNN and Vision Transformer training, and real-time inference with text-to-speech output.",
    metrics: [
      { value: "53,000", label: "Dataset images" },
      { value: "59", label: "Gesture classes" },
      { value: "92%", label: "Letter accuracy" },
      { value: "98%", label: "Word accuracy" },
    ],
    tech: ["Python", "PyTorch", "Vision Transformer", "CNN", "MediaPipe", "OpenCV"],
    links: [{ label: "Read the research feature", href: "#research" }],
    image: "/projects/sign-language.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "play-nepal",
    edition: "Case Study II",
    name: "Play Nepal",
    year: "2025",
    discipline: "Real-Time Systems · Game Engine",
    tagline:
      "A real-time multiplayer platform running 46 games on one authoritative, cheat-resistant engine.",
    featured: true,
    context:
      "Traditional Nepali games like Baghchal, Langur Burja, and Gatti lacked a unified online home. Browser games that trust client state are trivial to tamper with, and a single dropped packet can ruin a match.",
    approach:
      "Built around a single pluggable game-engine contract shared by both client and server. The browser renders and predicts smoothly while the server re-executes the exact same deterministic move logic to validate every turn.",
    architecture:
      "Deterministic Pure Engine Contract → Optimistic Client Render + Authoritative Socket.IO Server Replay → Atomic State Persistence (Prisma / PostgreSQL) → ELO & Reconnect Recovery.",
    impact:
      "Shipped 46 games on the shared engine with 100% server-validated moves, ELO and XP progression, AI opponents, and reconnect-safe sessions.",
    role: "Full stack engineer — contributed to the shared engine architecture, real-time room flows, and multiplayer features.",
    metrics: [
      { value: "46", label: "Games shipped" },
      { value: "1", label: "Shared engine contract" },
      { value: "100%", label: "Server-validated moves" },
    ],
    tech: ["React", "TypeScript", "Node.js", "Socket.IO", "Prisma", "PostgreSQL"],
    links: [],
    image: "/projects/play-nepal.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "scholaris",
    edition: "Case Study III",
    name: "Scholaris",
    year: "2025",
    discipline: "Platform · Multi-Tenancy",
    tagline:
      "A multi-tenant school operating system unifying 24 modules, 8 roles, and local Nepali payment gateways.",
    featured: true,
    context:
      "Schools frequently split admissions, attendance, grading, fee billing, and payroll across disconnected spreadsheets with inconsistent access control—while international payment processors do not support Nepali banking rails.",
    approach:
      "Consolidated 24 operational modules into a single multi-tenant platform governed by one role-permission matrix spanning eight roles from Super Admin to Parent. Every mutation is permission-checked and audit-logged.",
    architecture:
      "Tenant-Scoped Next.js App → Unified 8-Role RBAC & Audit Log Middleware → Pluggable Gateway Adapter (eSewa / Khalti / Fonepay) → Atomic Idempotent Transaction Claim.",
    impact:
      "Delivered all 24 modules with strict tenant isolation, full audit trails, and an idempotent payment flow verified against each local gateway sandbox so replayed callbacks cannot double-charge.",
    role: "Full stack engineer — built core school modules, permission boundaries, and the multi-gateway payment integration.",
    metrics: [
      { value: "24", label: "Integrated modules" },
      { value: "8", label: "Roles in one matrix" },
      { value: "3", label: "Nepali payment gateways" },
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "eSewa / Khalti / Fonepay"],
    links: [],
    image: "/projects/scholaris.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "wepark",
    edition: "Case Study IV",
    name: "WePark",
    year: "2024",
    discipline: "Computer Vision · Smart City",
    tagline:
      "Smart urban parking combining YOLO vehicle detection, number-plate OCR, and live occupancy analytics.",
    featured: true,
    context:
      "Urban drivers spend time and fuel circling for open spaces while lot operators lack live visibility into occupancy, turnover, and entry/exit logs.",
    approach:
      "Connected a YOLO vehicle-detection and license-plate OCR pipeline to a MERN analytics backend and operator dashboard, paired with a cross-platform Flutter app for drivers.",
    architecture:
      "Camera Feed → YOLO Detection + Plate OCR → Express/Node API & MongoDB Event Store → Live Operator Web Dashboard + Flutter Driver App.",
    impact:
      "Delivered an end-to-end real-time vision and reservation system giving operators live occupancy analytics and drivers mobile space lookup.",
    role: "Full stack & computer-vision engineer — built the detection pipeline, backend APIs, and analytics dashboard.",
    metrics: [
      { value: "YOLO", label: "Detection backbone" },
      { value: "Live", label: "Occupancy analytics" },
      { value: "iOS / Android", label: "Flutter client" },
    ],
    tech: ["YOLO", "OCR", "Flutter", "MongoDB", "Express", "React", "Node.js"],
    links: [],
    image: "/projects/wepark.webp",
    imageCredit: "Editorial plate — Unsplash",
  },

  /* ── Curated Archive ── */
  {
    id: "traffic",
    edition: "Archive 01",
    name: "Traffic Violation Detection System",
    year: "Ongoing",
    discipline: "Computer Vision · Tracking",
    tagline: "Real-time YOLO vehicle detection and multi-object tracking for helmet, lane, and traffic behavior analysis.",
    context:
      "Manual monitoring of urban traffic corridors does not scale, leaving most helmet and lane violations undetected.",
    approach:
      "Implemented a YOLO-based real-time vehicle detection pipeline with multi-object tracking so individual vehicles persist with stable identities across frames, extending into helmet violation, lane discipline, and traffic behavior analysis.",
    architecture:
      "Video Stream → YOLO Object Detection → Multi-Object Tracker (Persistent Vehicle IDs) → Helmet & Lane Violation Evaluator.",
    impact:
      "Real-time detection and multi-object tracking operational; helmet, lane-discipline, and intelligent traffic prediction modules in active development.",
    role: "Computer-vision engineer — detection pipeline, tracking, and violation analysis.",
    metrics: [{ value: "Real-time", label: "Detection + tracking" }],
    tech: ["Python", "PyTorch", "YOLO", "OpenCV", "Multi-Object Tracking"],
    links: [],
    image: "/projects/traffic.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "lexai",
    edition: "Archive 02",
    name: "LexAI",
    year: "2025",
    discipline: "Legal Tech · RAG",
    tagline: "Multi-tenant legal workspace with document-grounded AI retrieval and strict tenant isolation.",
    context:
      "Law firms juggle intake, case files, court dates, evidence logs, and invoicing across fragmented tools, while ungrounded AI tools risk hallucinating legal guidance.",
    approach:
      "Engineered an Express and Prisma API behind a React workspace with a firm-scoped document-chunk store for source-cited retrieval, plus rotating refresh tokens with reuse detection that revoke an entire token family on replay.",
    architecture:
      "Firm-Scoped Multi-Tenant API → Rotating Refresh Token Family Guard → Document Chunk Store → React Legal Workspace.",
    impact:
      "Authentication, dashboard, client CRM, and case management shipped end to end; AI assistant and document modules in active progression.",
    role: "Full stack engineer — multi-tenant architecture, auth, and core legal modules.",
    metrics: [
      { value: "4", label: "Firm-scoped roles" },
      { value: "0", label: "Cross-tenant queries" },
    ],
    tech: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    links: [],
    image: "/projects/lexai.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "researchmind",
    edition: "Archive 03",
    name: "ResearchMind AI",
    year: "2025",
    discipline: "Research Tools · Knowledge Graph",
    tagline: "Academic literature workspace with a 7-standard citation engine and auto-built knowledge graph.",
    context:
      "Researchers scatter PDFs across folders, reformat citations manually for every venue, and lack a structured way to traverse connections across their reading.",
    approach:
      "Built a TypeScript monorepo pairing an Express/Prisma API with a React workspace. Implemented a citation formatter across seven academic standards and a graph builder projecting papers, authors, institutions, and topics, with pgvector embeddings modeled in the schema.",
    architecture:
      "TypeScript Monorepo → Prisma + PostgreSQL / pgvector Schema → 7-Format Citation Engine + 4-Entity Knowledge Graph Projection.",
    impact:
      "Data model, authentication, collaborative workspaces, citation engine, and knowledge graph working end to end.",
    role: "Full stack engineer — data modeling, auth, citation engine, and knowledge graph.",
    metrics: [
      { value: "7", label: "Citation formats" },
      { value: "4", label: "Graph entity types" },
    ],
    tech: ["React", "TypeScript", "Express", "Prisma", "pgvector"],
    links: [],
    image: "/projects/researchmind.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "budhanilkantha",
    edition: "Archive 04",
    name: "Budhanilkantha Youth Council",
    year: "2025",
    discipline: "Civic Tech · Bilingual",
    tagline: "Bilingual municipal youth platform with database-enforced Row Level Security and five citizen services.",
    context:
      "The municipal youth council managed membership applications, volunteer intake, and event registrations manually without a secure public portal.",
    approach:
      "Built a React and Supabase platform with a schema-driven CMS and five digital services. Enforced access control directly in PostgreSQL Row Level Security so public users can submit forms without ever reading back citizen records. Added romanized-to-Devanagari transliteration and Nepali calendar support.",
    architecture:
      "Bilingual React SPA (Single Route Tree) → Supabase PostgreSQL + Row Level Security → Schema-Driven Admin CMS.",
    impact:
      "A live bilingual civic platform serving membership registration, five citizen services, and an independent admin CMS.",
    role: "Full stack engineer — public portal, membership workflow, and admin panel.",
    metrics: [
      { value: "5", label: "Citizen services" },
      { value: "2", label: "Languages, one route tree" },
    ],
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    links: [],
    image: "/projects/budhanilkantha-youth-council.jpg",
  },
  {
    id: "dhrubatara",
    edition: "Archive 05",
    name: "Dhrubatara English School",
    year: "2025",
    discipline: "Web Platform · CMS",
    tagline: "Bilingual school platform with symbol-number result lookup, CSV bulk import, and custom admin CMS.",
    context:
      "The school lacked online admissions, notice publishing, result lookup, and Nepali localization, requiring developer intervention for routine updates.",
    approach:
      "Rebuilt on Next.js with a role-based admin CMS managing notices, news, events, gallery, results, vacancies, and admissions. Implemented public symbol-number result lookup, CSV bulk import, and cookie-resolved English/नेपाली switching.",
    architecture:
      "Next.js SSR (45 Routes) → Cookie-Resolved Bilingual Middleware → Prisma / PostgreSQL CMS + Bulk CSV Importer.",
    impact:
      "Production site and CMS allowing school staff to publish notices, events, and exam results independently.",
    role: "Full stack engineer — public site, admin modules, and Nepali localization.",
    metrics: [
      { value: "45", label: "Server-rendered pages" },
      { value: "2", label: "Languages" },
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    links: [],
    image: "/projects/dhrubatara.jpeg",
    imageFit: "contain",
  },
  {
    id: "pexelpulse",
    edition: "Archive 06",
    name: "PexelPulse Creative",
    year: "2024",
    discipline: "Motion · Frontend",
    tagline: "Responsive company website built around choreographed Framer Motion transitions.",
    context: "The studio needed a frontend that reflected its visual craft without relying on a generic agency template.",
    approach:
      "Developed a responsive, animated website using React, Tailwind CSS, and Framer Motion featuring restrained scroll reveals, crisp typography, and responsive layouts.",
    architecture: "React + TypeScript → Tailwind Design System + Framer Motion Reveal Primitives.",
    impact: "Fast, cohesive marketing site live across desktop and mobile.",
    role: "Frontend engineer & motion designer.",
    metrics: [],
    tech: ["React", "Framer Motion", "Tailwind CSS", "TypeScript"],
    links: [{ label: "Visit live site", href: "https://pexelpulsecreative.com/" }],
    image: "/projects/pexelpulse.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
  {
    id: "vision-board",
    edition: "Archive 07",
    name: "Vision Board",
    year: "2023",
    discipline: "Frontend · State",
    tagline: "Focused drag-and-drop project management application powered by predictable Redux state.",
    context: "Many task boards feel visually noisy and sluggish during rapid prioritization.",
    approach:
      "Built with React, TypeScript, and Redux, implementing drag-and-drop workflows and modular UI components for instant column and card reordering.",
    architecture: "React + TypeScript → Normalized Redux Store → Modular Drag-and-Drop Board.",
    impact: "Responsive, uncluttered task management workspace built for daily planning.",
    role: "Frontend engineer & designer — interaction design, state architecture, and UI.",
    metrics: [],
    tech: ["React", "TypeScript", "Redux", "Tailwind CSS"],
    links: [],
    image: "/projects/vision-board.webp",
    imageCredit: "Editorial plate — Unsplash",
  },
];

/* ----------------------------- Research ----------------------------- */
export const RESEARCH = {
  title: "Nepali Sign Language Letter Detection & Spelling Using Deep Learning",
  status: "Accepted, In Press",
  venue: "InJET / KEC Journal",
  year: "2024",
  paperUrl: "",
  interests: [
    "Computer Vision",
    "Deep Learning",
    "Multimodal Data Processing",
    "Geospatial Intelligence",
    "Intelligent Transportation Systems",
    "Maritime Informatics",
    "Human-Centered AI",
  ],
  abstract:
    "A computer-vision study addressing low-resource language inclusion for Nepali Sign Language. Working with a dataset of approximately 53,000 images across 59 classes (36 consonants and 23 words) and comparing Convolutional Neural Networks (CNNs) against Vision Transformers (ViTs), the study reports 92% letter-recognition accuracy and 98% word-recognition accuracy—exploring text generation and vocoder-based text-to-speech to support accessible communication.",
  pipeline: [
    {
      stage: "01",
      name: "Capture",
      detail: "Approximately 53,000 structured images spanning 59 gesture classes — 36 Nepali consonants and 23 words.",
      spec: "53K frames · 59 classes",
    },
    {
      stage: "02",
      name: "Preprocess",
      detail: "MediaPipe extracts hand landmark topology; image preprocessing, grayscale conversion, and data augmentation support model training.",
      spec: "MediaPipe + OpenCV",
    },
    {
      stage: "03",
      name: "Classify",
      detail: "Compared Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) for static sign recognition.",
      spec: "ViT vs. CNN",
    },
    {
      stage: "04",
      name: "Spell",
      detail: "Sequential letter predictions are buffered and assembled into coherent Nepali words.",
      spec: "Sequence assembly",
    },
    {
      stage: "05",
      name: "Speak",
      detail: "Text generation and vocoder-based text-to-speech convert recognized signs into spoken audio.",
      spec: "Gesture → Audio",
    },
  ],
  findings: [
    { value: "92%", label: "Letter recognition accuracy", note: "Reported in the comparative CNN / ViT study" },
    { value: "98%", label: "Word recognition accuracy", note: "Evaluated across the 23 word classes" },
    { value: "59", label: "Gesture classes", note: "36 consonants and 23 words (~53,000 images)" },
  ],
} as const;

/* ----------------------------- Leadership ----------------------------- */
export type LeadershipItem = {
  index: string;
  role: string;
  org: string;
  focus: string;
  description: string;
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    index: "I",
    role: "Board Member",
    org: "Women Leaders in Technology (WLiT)",
    focus: "Strategy & Community",
    description:
      "Shaping strategy and programming to advance women in technology—from technical workshops to long-term community partnerships.",
  },
  {
    index: "II",
    role: "Mentorship Strategic Co-Lead",
    org: "Women Leaders in Technology (WLiT)",
    focus: "Mentorship & Speaking",
    description:
      "Designed and led mentorship cohorts pairing emerging engineers with experienced practitioners, centered on technical confidence, public speaking, and career growth.",
  },
  {
    index: "III",
    role: "Technical & Leadership Instructor",
    org: "Women Leaders in Technology (WLiT) Bootcamp",
    focus: "Backend & Facilitation",
    description:
      "Delivered technical bootcamp sessions covering Node.js and Express.js while facilitating leadership-focused learning sessions and hands-on practical activities.",
  },
  {
    index: "IV",
    role: "Campus Director",
    org: "Locus · Lalitpur Engineering College",
    focus: "Operations & Events",
    description:
      "Directed campus operations for Nepal's national engineering tech festival, coordinating volunteer teams and technical programming.",
  },
];

/* ----------------------------- Experience ----------------------------- */
export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  kind?: "work" | "education";
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Freelance Full Stack Developer",
    company: "Mariewise",
    location: "UAE · Remote",
    period: "2025 — Present",
    description:
      "Developing and integrating features for a maritime forensic analysis platform used to investigate vessel incidents through Voyage Data Recorder (VDR) data.",
    highlights: [
      "Work across React and TypeScript frontend applications and Python / Django backend services",
      "Process and integrate raw VDR data to present vessel movements, speed, heading, and nearby traffic on nautical charts",
      "Integrate synchronized navigation data, bridge audio, and recorded video into a unified incident-reconstruction playback experience",
      "Build maritime and time-series data workflows with PostgreSQL, PostGIS, and TimescaleDB",
    ],
  },
  {
    role: "Teaching Assistant (Software Engineering)",
    company: "Lalitpur Engineering College",
    location: "Lalitpur, Nepal",
    period: "2025 — Present",
    description:
      "Assisting in teaching Software Engineering courses to BCA undergraduate students—bridging software theory with practical engineering workflows.",
    highlights: [
      "Conduct tutorials, mentor undergraduate students, and support coursework evaluation",
      "Guide student teams through software design, architecture, and practical development concepts",
      "Foster a rigorous, supportive undergraduate engineering classroom",
    ],
  },
  {
    role: "Technical & Leadership Instructor",
    company: "Women Leaders in Technology (WLiT) Bootcamp",
    location: "Kathmandu, Nepal",
    period: "Bootcamp",
    description:
      "Delivered hands-on backend engineering and leadership instruction for women entering software engineering.",
    highlights: [
      "Delivered technical sessions covering Node.js and Express.js",
      "Facilitated leadership-focused learning sessions and guided participants through practical activities",
    ],
  },
  {
    role: ".NET Developer Intern",
    company: "Uranus Tech",
    location: "Kathmandu, Nepal",
    period: "2025",
    description:
      "Developed internal tools using C# and .NET while contributing to backend feature implementation and API integration.",
    highlights: [
      "Developed internal tools using C# / .NET",
      "Assisted with API integration and backend feature implementation",
      "Strengthened relational database and production backend fundamentals",
    ],
  },
  {
    kind: "education",
    role: "BE in Computer Engineering",
    company: "Lalitpur Engineering College · Tribhuvan University",
    location: "Lalitpur, Nepal",
    period: "2020 — 2025",
    description:
      "Bachelor of Engineering in Computer Engineering, graduating First Division (77.10%) with deep learning sign-language research accepted by InJET / KEC Journal.",
    highlights: [
      "Percentage: 77.10% — First Division",
      "Research paper accepted and in press at InJET / KEC Journal",
      "Returned to the department as a Software Engineering Teaching Assistant",
    ],
  },
];

/* ----------------------------- Stack ----------------------------- */
export type SkillNode = {
  name: string;
  domain: "ai" | "frontend" | "backend" | "data";
  weight: 1 | 2 | 3;
};

export const DOMAINS = {
  ai: {
    label: "AI & Computer Vision",
    short: "AI & Vision",
    summary: "CNNs, Vision Transformers, YOLO tracking, and real-time multimodal pipelines.",
  },
  frontend: {
    label: "Frontend Craft",
    short: "Frontend",
    summary: "Type-safe React & TypeScript interfaces, geospatial charts, and deliberate motion.",
  },
  backend: {
    label: "Backend Systems",
    short: "Backend",
    summary: "Python/Django services, Node.js/Express APIs, C#/.NET, and real-time sockets.",
  },
  data: {
    label: "Data, GIS & Cloud",
    short: "Data & GIS",
    summary: "PostgreSQL, PostGIS, TimescaleDB time-series, QGIS geospatial workflows, and AWS.",
  },
} as const;

export const SKILLS: SkillNode[] = [
  { name: "Python", domain: "ai", weight: 1 },
  { name: "Vision Transformers", domain: "ai", weight: 1 },
  { name: "PyTorch", domain: "ai", weight: 2 },
  { name: "CNNs", domain: "ai", weight: 2 },
  { name: "YOLO", domain: "ai", weight: 2 },
  { name: "OpenCV", domain: "ai", weight: 3 },
  { name: "MediaPipe", domain: "ai", weight: 3 },
  { name: "Transfer Learning", domain: "ai", weight: 3 },

  { name: "React", domain: "frontend", weight: 1 },
  { name: "TypeScript", domain: "frontend", weight: 1 },
  { name: "JavaScript", domain: "frontend", weight: 2 },
  { name: "Next.js", domain: "frontend", weight: 2 },
  { name: "Tailwind CSS", domain: "frontend", weight: 2 },
  { name: "Framer Motion", domain: "frontend", weight: 3 },
  { name: "Flutter", domain: "frontend", weight: 3 },
  { name: "Figma", domain: "frontend", weight: 3 },

  { name: "Django", domain: "backend", weight: 1 },
  { name: "Node.js", domain: "backend", weight: 1 },
  { name: "Express.js", domain: "backend", weight: 2 },
  { name: "REST APIs", domain: "backend", weight: 2 },
  { name: "C# / .NET", domain: "backend", weight: 3 },
  { name: "Socket.IO", domain: "backend", weight: 3 },

  { name: "PostgreSQL", domain: "data", weight: 1 },
  { name: "PostGIS", domain: "data", weight: 1 },
  { name: "TimescaleDB", domain: "data", weight: 2 },
  { name: "MongoDB", domain: "data", weight: 2 },
  { name: "MySQL", domain: "data", weight: 2 },
  { name: "QGIS / R", domain: "data", weight: 3 },
  { name: "AWS", domain: "data", weight: 3 },
];

/* ----------------------------- Writing & Speaking ----------------------------- */
export type Publication = {
  title: string;
  venue: string;
  year: string;
  status: string;
  summary: string;
  href?: string;
};

export const PUBLICATIONS: Publication[] = [
  {
    title: "Nepali Sign Language Letter Detection & Spelling Using Deep Learning",
    venue: "InJET / KEC Journal",
    year: "2024",
    status: "Accepted, In Press",
    summary:
      "Comparing Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) on an approximately 53,000-image Nepali Sign Language dataset across 59 classes, reporting 92% letter and 98% word recognition accuracy with vocoder-based text-to-speech.",
  },
];

export type Talk = {
  title: string;
  venue: string;
  year: string;
  summary: string;
};

export const TALKS: Talk[] = [];

/* ----------------------------- Credentials ----------------------------- */
export type Credential = {
  title: string;
  issuer: string;
  category: string;
};

export const CREDENTIALS: Credential[] = [
  { title: "Licensed Computer Engineer", issuer: "Nepal Engineering Council · Reg. No. 94751", category: "Licensure" },
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", category: "Certification" },
  { title: "Ocean Sessions — Sustainable Blue Economy", issuer: "Copernicus Marine Team · Dec 2026 (Python, QGIS, R)", category: "Training" },
  { title: "WECode Participant", issuer: "Harvard University", category: "Conference" },
  { title: "Grace Hopper Conference", issuer: "AnitaB.org · India", category: "Conference" },
  { title: "All-Female & Ace Hackathons", issuer: "Participant", category: "Hackathons" },
];
