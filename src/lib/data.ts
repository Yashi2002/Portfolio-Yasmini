/**
 * Central content for the portfolio. Section components are presentational —
 * all copy, links, and figures live here.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TODO — Yasmini: these are things you mentioned that I had no real details for.
 * I deliberately did NOT invent them. Fill them in and they'll appear on the site;
 * leave them empty and the sections simply omit them.
 *
 *   • SPEAKING[]      — the Municipal AI Conference talk, SOCE presidency, and any
 *                       other talks. Add title / venue / year / one-line summary.
 *   • AWARDS[]        — hackathon placements and any awards worth naming.
 *   • PROJECTS[]      — you mentioned GIS and Maritime Navigation Systems work,
 *                       but neither exists here. Add them in the same shape as
 *                       the others and they'll render as case studies.
 *   • PROFILE.socials.researchgate — currently the bare researchgate.net homepage.
 *   • RESEARCH.paperUrl — link to the KEC Journal paper once it's online.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const PROFILE = {
  name: "Yasmini Gyawali",
  intro:
    "I'm a licensed computer engineer working across deep learning and production software. I built Nepal's first large-scale sign-language dataset and the vision models that read it, and I ship multi-tenant platforms that people depend on daily.",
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
} as const;

/* ----------------------------- Opening figures ----------------------------- */
/** Four numbers that do the arguing. Kept to four so each one keeps its weight. */
export const FIGURES = [
  { value: "53", unit: "K", label: "Images in a dataset I built" },
  { value: "92", unit: "%", label: "Vision Transformer accuracy" },
  { value: "46", unit: "", label: "Games on one shared engine" },
  { value: "AWS", unit: "", label: "Certified Cloud Practitioner" },
] as const;

/* ----------------------------- Projects ----------------------------- */
export type Metric = { value: string; label: string };

export type Project = {
  name: string;
  year: string;
  discipline: string;
  tagline: string;
  /** Featured projects render as full case-study spreads; the rest fall into the index. */
  featured?: boolean;
  problem: string;
  approach: string;
  impact: string;
  role: string;
  metrics: Metric[];
  tech: string[];
  links: { label: string; href: string }[];
  /** Optional image in /public. Falls back to a typographic plate. */
  image?: string;
  imageFit?: "cover" | "contain";
};

export const PROJECTS: Project[] = [
  {
    name: "Nepali Sign Language Recognition",
    year: "2024",
    discipline: "Deep Learning · Computer Vision",
    tagline:
      "An end-to-end deep learning system that bridges the communication gap for Nepal's Deaf community.",
    featured: true,
    problem:
      "Nepali Sign Language is a low-resource language. There were no high-quality public datasets and no accessible recognition tools, which left the Deaf community entirely unserved by modern computer vision — the models existed, the data did not.",
    approach:
      "I collected the dataset myself: 53,000 images across 59 gesture classes. On top of it I trained both CNN and Vision Transformer models, then layered MediaPipe hand tracking and OpenCV preprocessing into a real-time pipeline, with text generation and text-to-speech closing the loop from gesture to spoken word.",
    impact:
      "92% letter-level accuracy and 98% word-recognition accuracy. The research was accepted for publication in the KEC Journal.",
    role: "Lead researcher & engineer — data collection, model architecture, training, and the end-to-end application.",
    metrics: [
      { value: "53,000", label: "Images collected" },
      { value: "59", label: "Gesture classes" },
      { value: "92%", label: "Letter accuracy" },
      { value: "98%", label: "Word accuracy" },
    ],
    tech: ["Python", "TensorFlow", "Vision Transformer", "CNN", "MediaPipe", "OpenCV"],
    links: [{ label: "Read the research", href: "#research" }],
  },
  {
    name: "Play Nepal",
    year: "2025",
    discipline: "Real-time Systems · Game Engine",
    tagline:
      "A real-time multiplayer platform running 46 games on a single cheat-resistant engine.",
    featured: true,
    problem:
      "Nepal had no unified home for its traditional games — Baghchal, Langur Burja, Gatti. And naive browser games trust the client, so matches can be cheated and a dropped connection loses the game.",
    approach:
      "The whole platform is designed around one idea: a single pluggable game-engine contract shared by client and server. The client renders and predicts; the server re-runs the identical move logic to validate every move. Because the engines are pure and deterministic, replay, reconnect, and anti-cheat fall out for free — and adding a new game is one engine file, not a rewrite.",
    impact:
      "46 games shipped on the shared engine, with authoritative server validation, ELO and XP progression, AI opponents, and reconnect-safe matches.",
    role: "Full stack engineer at Slingshot Creatives — contributed to this team build.",
    metrics: [
      { value: "46", label: "Games shipped" },
      { value: "1", label: "Shared engine contract" },
      { value: "100%", label: "Server-validated moves" },
    ],
    tech: ["React", "TypeScript", "Node.js", "Socket.IO", "Prisma", "PostgreSQL"],
    links: [],
  },
  {
    name: "Scholaris",
    year: "2025",
    discipline: "Platform · Multi-tenancy",
    tagline:
      "A multi-tenant school platform: 24 modules, 8 roles, and Nepali online fee payments.",
    featured: true,
    problem:
      "Schools run enrollment, attendance, grading, fee collection, and payroll across disconnected spreadsheets with no consistent access control — and international payment processors don't serve the Nepali market at all.",
    approach:
      "I consolidated 24 modules into one multi-tenant platform where a single permission matrix governs eight roles, from Super Admin to Parent. Every mutation is permission-checked and audit-logged. A pluggable gateway layer puts eSewa, Khalti, and Fonepay behind one interface, and each transaction is claimed atomically so a replayed callback can never double-charge a parent.",
    impact:
      "All 24 modules shipped, with multi-tenancy, audit logging, and a payment flow verified against every gateway's sandbox.",
    role: "Full stack engineer at Slingshot Creatives — module and payment work.",
    metrics: [
      { value: "24", label: "Modules" },
      { value: "8", label: "Roles in one matrix" },
      { value: "3", label: "Payment gateways" },
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "eSewa / Khalti / Fonepay"],
    links: [],
  },
  {
    name: "WePark",
    year: "2024",
    discipline: "Computer Vision · Smart City",
    tagline: "Smart parking with vehicle detection, plate OCR, and real-time analytics.",
    featured: true,
    problem:
      "Urban drivers burn time and fuel circling for parking, while operators have no real-time visibility into occupancy or turnover.",
    approach:
      "A YOLO detection pipeline with number-plate OCR feeds a MERN analytics dashboard for live occupancy, paired with a Flutter app so drivers can find and reserve a space from their phone.",
    impact:
      "A working real-time pipeline that cuts search time for drivers and gives operators live occupancy analytics.",
    role: "Full stack & computer-vision engineer — detection pipeline, backend APIs, and dashboard.",
    metrics: [
      { value: "YOLO", label: "Detection backbone" },
      { value: "Real-time", label: "Occupancy analytics" },
      { value: "iOS / Android", label: "Flutter client" },
    ],
    tech: ["YOLO", "OCR", "Flutter", "MongoDB", "Express", "React", "Node.js"],
    links: [],
  },

  /* ── The index. Real work, presented as a catalogue rather than a spread. ── */
  {
    name: "LexAI",
    year: "2025",
    discipline: "Legal Tech · RAG",
    tagline: "A multi-tenant legal platform with an AI assistant grounded in each firm's documents.",
    problem:
      "Law firms juggle intake, case files, court dates, evidence chain-of-custody, and invoicing across disconnected tools — and legal AI tools hallucinate, which is unacceptable when the output is legal advice.",
    approach:
      "An Express and Prisma API behind a React dashboard, with a document-chunk store so AI answers stay grounded in real firm documents and cite their sources. Rotating refresh tokens with reuse detection revoke an entire token family if a stolen token is replayed.",
    impact:
      "Authentication, dashboard, client CRM, and case management shipped end to end; the AI assistant and document modules are next.",
    role: "Full stack engineer at Slingshot Creatives.",
    metrics: [
      { value: "4", label: "Roles, firm-scoped" },
      { value: "0", label: "Cross-tenant queries" },
    ],
    tech: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    links: [],
  },
  {
    name: "ResearchMind AI",
    year: "2025",
    discipline: "Research Tools · Knowledge Graph",
    tagline: "A research workspace with a citation engine and an auto-built knowledge graph.",
    problem:
      "Researchers scatter PDFs across folders, reformat citations by hand for every journal, and have no way to query across their own reading. There's no single place where a literature review actually lives.",
    approach:
      "A monorepo with an Express and Prisma API behind a React workspace. The citation engine formats across seven standards, and a graph builder projects documents, authors, institutions, and topics into a connected map of the library. pgvector embeddings are modeled directly in the schema for retrieval.",
    impact:
      "Data model, auth, workspace collaboration, citation engine, and knowledge graph all working; RAG chat is the next milestone.",
    role: "Full stack engineer — data modeling, auth, citation engine, and knowledge graph.",
    metrics: [
      { value: "7", label: "Citation formats" },
      { value: "4", label: "Entity types in the graph" },
    ],
    tech: ["React", "TypeScript", "Express", "Prisma", "pgvector"],
    links: [],
  },
  {
    name: "Budhanilkantha Youth Council",
    year: "2025",
    discipline: "Civic Tech · Bilingual",
    tagline: "A bilingual civic platform for a municipal youth council.",
    problem:
      "The council had no digital presence. Membership applications, volunteer sign-ups, and event registrations were all manual, and citizens' personal data had nowhere safe to live.",
    approach:
      "A React and Supabase platform with a schema-driven CMS and five digital citizen services. Access control is enforced at the database, not the UI — the public can submit an application but can never read one back. Content is fully bilingual, with live romanized-to-Devanagari transliteration and Nepali date support.",
    impact:
      "A live civic platform with membership registration, five digital services, an admin CMS, and real council content published bilingually.",
    role: "Full stack engineer — public site, membership flow, and admin panel.",
    metrics: [
      { value: "5", label: "Citizen services" },
      { value: "2", label: "Languages, one route tree" },
    ],
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    links: [],
    image: "/projects/budhanilkantha-youth-council.jpg",
  },
  {
    name: "Dhrubatara English School",
    year: "2025",
    discipline: "Web Platform · CMS",
    tagline: "A bilingual school site with a custom admin CMS and lead management.",
    problem:
      "The school's site had no online admissions, no notices or events, no result publishing, no Nepali support, and no way for staff to change a word without calling a developer.",
    approach:
      "Rebuilt on Next.js with a role-based admin CMS covering notices, news, events, gallery, results, vacancies, and applications. Added public symbol-number result lookup, CSV bulk result import, and cookie-resolved bilingual content so English and नेपाली stay in sync without duplicating routes.",
    impact:
      "A production site and CMS where school staff publish notices, results, and events independently — with SEO, structured data, and a mobile-first layout the old site never had.",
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
    name: "Traffic Violation Detection",
    year: "2024",
    discipline: "Computer Vision · Tracking",
    tagline: "Real-time vehicle detection and multi-object tracking for violation analysis.",
    problem:
      "Traffic violations in busy corridors are policed manually, which doesn't scale. Most violations simply go unseen.",
    approach:
      "A YOLO-based real-time detection pipeline with multi-object tracking, so individual vehicles can be followed across frames — the prerequisite for judging a violation rather than merely spotting a vehicle.",
    impact:
      "Real-time detection and multi-object tracking working; helmet and lane-violation analysis in progress.",
    role: "Computer-vision engineer — detection pipeline, tracking, and violation logic.",
    metrics: [{ value: "Real-time", label: "Detection + tracking" }],
    tech: ["Python", "YOLO", "OpenCV", "Multi-Object Tracking"],
    links: [],
  },
  {
    name: "Slingshot Creatives",
    year: "2025",
    discipline: "Marketing Site · Brand",
    tagline: "The corporate site for a Kathmandu software, AI, and branding agency.",
    problem:
      "The agency needed a web presence credible enough to win enterprise, government, and international clients. A templated agency page would have undercut the pitch.",
    approach:
      "A React and Vite app with a locked brand system, scroll-triggered counters, a filterable portfolio, and a process timeline — motion used to guide attention rather than decorate. Benchmarked against Apple, Stripe, and Linear rather than local competitors.",
    impact: "A complete, visually polished marketing site across all 14 routes.",
    role: "Full stack engineer at Slingshot Creatives.",
    metrics: [{ value: "14", label: "Routes" }],
    tech: ["React", "TypeScript", "Vite", "Framer Motion"],
    links: [],
    image: "/projects/slingshot-creatives.png",
    imageFit: "contain",
  },
  {
    name: "PexelPulse Creative",
    year: "2024",
    discipline: "Motion · Frontend",
    tagline: "A responsive, animation-rich company site with premium motion design.",
    problem: "The brand needed a site that felt as forward-thinking as its work, not a templated agency page.",
    approach:
      "A bespoke, motion-driven experience in Framer Motion and Tailwind — choreographed reveals, fluid layouts, and refined hover interactions, kept performant and accessible across devices.",
    impact: "A standout marketing site that elevates the brand's presence.",
    role: "Frontend engineer & motion designer.",
    metrics: [],
    tech: ["React", "Framer Motion", "Tailwind", "TypeScript"],
    links: [{ label: "Live site", href: "https://pexelpulsecreative.com/" }],
  },
  {
    name: "Vision Board",
    year: "2023",
    discipline: "Frontend · State",
    tagline: "A drag-and-drop project management application.",
    problem: "Generic task tools feel cluttered and slow; teams want a focused board that's pleasant to use.",
    approach:
      "A drag-and-drop board with Redux-managed state and modular UI components, so reordering feels instant and the interface stays uncluttered.",
    impact: "A snappy, modular board that makes task management feel effortless.",
    role: "Frontend engineer & designer — interaction design, state architecture, and UI.",
    metrics: [],
    tech: ["React", "TypeScript", "Redux", "Tailwind"],
    links: [],
  },
];

/* ----------------------------- Research ----------------------------- */
export const RESEARCH = {
  title: "Nepali Sign Language Letter Detection & Spelling Using Deep Learning",
  status: "Accepted",
  venue: "KEC Journal",
  year: "2024",
  paperUrl: "",
  abstract:
    "A study in computer vision focused on low-resource language inclusion. By curating a custom dataset and leveraging Vision Transformer architectures alongside CNNs, the work achieves high accuracy in static letter detection and word spelling — with accessibility built in through text generation and text-to-speech.",
  /** The pipeline, stage by stage. Rendered as a typographic diagram, not a graphic. */
  pipeline: [
    { stage: "01", name: "Capture", detail: "53,000 images across 59 gesture classes, collected from scratch." },
    { stage: "02", name: "Landmark", detail: "MediaPipe extracts hand topology; OpenCV normalises lighting and scale." },
    { stage: "03", name: "Classify", detail: "A Vision Transformer attends over image patches; a CNN baseline anchors the comparison." },
    { stage: "04", name: "Spell", detail: "Letter predictions are assembled into words with temporal smoothing." },
    { stage: "05", name: "Speak", detail: "Text-to-speech closes the loop from gesture to spoken sentence." },
  ],
  findings: [
    { value: "92%", label: "Letter-level accuracy", note: "Vision Transformer, held-out test set" },
    { value: "98%", label: "Word-recognition accuracy", note: "With temporal smoothing" },
    { value: "59", label: "Gesture classes", note: "Consonants, vowels, and numerals" },
  ],
} as const;

/* ----------------------------- Leadership ----------------------------- */
export type LeadershipItem = {
  role: string;
  org: string;
  description: string;
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Board Member",
    org: "Women Leaders in Technology",
    description:
      "Shaping strategy and programming to advance women in technology — from workshops to community partnerships.",
  },
  {
    role: "Mentorship Strategic Co-Lead",
    org: "Women Leaders in Technology",
    description:
      "Designed and led mentorship programs pairing emerging engineers with experienced mentors, focused on public speaking and career growth.",
  },
  {
    role: "Campus Director",
    org: "Locus",
    description:
      "Directed campus operations for Nepal's premier engineering tech festival, coordinating large volunteer teams and high-impact events.",
  },
  {
    role: "Teaching Assistant",
    org: "Lalitpur Engineering College",
    description:
      "Mentoring undergraduate engineers — guiding labs, reviewing projects, and making complex concepts approachable.",
  },
];

/* ----------------------------- Experience ----------------------------- */
export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full Stack Engineer",
    company: "Slingshot Creatives",
    period: "2025 — Present",
    description:
      "Building and shipping production web applications end to end — from architecture and APIs to polished, responsive front-ends.",
    highlights: [
      "Shipped Scholaris, Play Nepal, and LexAI across the team's platform work",
      "Turn product requirements into scalable, multi-tenant architecture",
      "Own performant, accessible user experiences through to delivery",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Mariewise",
    period: "2025 — Present",
    description:
      "Designing and shipping production web and mobile applications end to end for clients.",
    highlights: [
      "Own full-stack delivery across the MERN ecosystem",
      "Translate client goals into scalable architecture",
      "Ship accessible, high-performance interfaces",
    ],
  },
  {
    role: "Teaching Assistant",
    company: "Lalitpur Engineering College",
    period: "2025 — Present",
    description:
      "Mentoring undergraduate engineers — guiding labs, reviewing projects, and making complex concepts approachable.",
    highlights: [
      "Support coursework in programming and engineering fundamentals",
      "Mentor students through hands-on projects",
      "Foster an inclusive, curious learning environment",
    ],
  },
  {
    role: ".NET Developer Intern",
    company: "Uranus Tech",
    period: "2025",
    description:
      "Contributed to enterprise application features using the .NET stack, working inside production engineering practices.",
    highlights: [
      "Built and maintained .NET application features",
      "Collaborated within an agile delivery team",
      "Strengthened backend and database skills",
    ],
  },
];

/* ----------------------------- Stack ----------------------------- */
/**
 * The stack is drawn as a graph, so skills carry a domain (which cluster they
 * belong to) and a weight (how central they are — 1 is core, 3 is peripheral).
 */
export type SkillNode = {
  name: string;
  domain: "ai" | "frontend" | "backend" | "data";
  weight: 1 | 2 | 3;
};

export const DOMAINS = {
  ai: "Artificial Intelligence",
  frontend: "Frontend",
  backend: "Backend",
  data: "Data & Infrastructure",
} as const;

export const SKILLS: SkillNode[] = [
  { name: "Vision Transformer", domain: "ai", weight: 1 },
  { name: "YOLO", domain: "ai", weight: 1 },
  { name: "CNN", domain: "ai", weight: 2 },
  { name: "OpenCV", domain: "ai", weight: 2 },
  { name: "MediaPipe", domain: "ai", weight: 3 },
  { name: "TensorFlow", domain: "ai", weight: 2 },
  { name: "Transfer Learning", domain: "ai", weight: 3 },

  { name: "React", domain: "frontend", weight: 1 },
  { name: "TypeScript", domain: "frontend", weight: 1 },
  { name: "Next.js", domain: "frontend", weight: 2 },
  { name: "Tailwind", domain: "frontend", weight: 2 },
  { name: "Framer Motion", domain: "frontend", weight: 3 },
  { name: "Redux", domain: "frontend", weight: 3 },
  { name: "Flutter", domain: "frontend", weight: 3 },

  { name: "Node.js", domain: "backend", weight: 1 },
  { name: "Express", domain: "backend", weight: 2 },
  { name: "Socket.IO", domain: "backend", weight: 3 },
  { name: "REST APIs", domain: "backend", weight: 2 },
  { name: "Auth & Sessions", domain: "backend", weight: 2 },
  { name: ".NET", domain: "backend", weight: 3 },

  { name: "PostgreSQL", domain: "data", weight: 1 },
  { name: "Prisma", domain: "data", weight: 2 },
  { name: "MongoDB", domain: "data", weight: 2 },
  { name: "pgvector", domain: "data", weight: 3 },
  { name: "Supabase", domain: "data", weight: 3 },
  { name: "AWS", domain: "data", weight: 2 },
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
    venue: "KEC Journal",
    year: "2024",
    status: "Accepted",
    summary:
      "Curating a 53,000-image dataset for a low-resource language, then training Vision Transformer and CNN models to read it — with text-to-speech closing the accessibility loop.",
  },
];

/** TODO — Yasmini: add the Municipal AI Conference talk and SOCE presidency here. */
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
  year?: string;
};

export const CREDENTIALS: Credential[] = [
  { title: "Licensed Computer Engineer", issuer: "Nepal Engineering Council" },
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { title: "WECode Participant", issuer: "Harvard University" },
  { title: "Grace Hopper India", issuer: "AnitaB.org" },
];
