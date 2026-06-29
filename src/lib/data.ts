/**
 * Central content for the portfolio.
 * Editing copy/links here keeps the section components presentational.
 */

export const PROFILE = {
  firstName: "YASMINI",
  lastName: "GYAWALI",
  roles: ["Full Stack Engineer", "AI Researcher", "Computer Engineer"],
  tagline:
    "Building scalable software, intelligent AI systems, and digital experiences that solve real-world problems.",
  email: "yasmini.gyawali@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/yasmini",
    linkedin: "https://linkedin.com/in/yasmini-gyawali",
    researchgate: "https://www.researchgate.net/",
  },
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

/* ----------------------------- Impact ----------------------------- */
export type ImpactStat = {
  value: number | null;
  display?: string;
  suffix?: string;
  prefix?: string;
  label: string;
  accent: "violet" | "cyan";
};

export const IMPACT: ImpactStat[] = [
  { value: 53000, suffix: "+", label: "Images Collected", accent: "violet" },
  { value: 92, suffix: "%", label: "Vision Transformer Accuracy", accent: "cyan" },
  { value: 98, suffix: "%", label: "Word Recognition Accuracy", accent: "violet" },
  { value: 5, suffix: "+", label: "Years of Technical Projects", accent: "cyan" },
  { value: null, display: "AWS", label: "Certified Practitioner", accent: "violet" },
  { value: null, display: "Published", label: "AI Research", accent: "cyan" },
];

/* ----------------------------- About timeline ----------------------------- */
export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export const JOURNEY: TimelineItem[] = [
  {
    year: "2020",
    title: "Started Computer Engineering",
    description:
      "Began the rigorous journey into algorithms, systems, and the foundational pillars of computing — discovering a love for building software that solves real problems.",
  },
  {
    year: "2023",
    title: "Leadership Journey",
    description:
      "Stepped into community and technical leadership — directing campus initiatives and championing diversity in technology through Women Leaders in Technology.",
  },
  {
    year: "2024",
    title: "AI Research",
    description:
      "Led an end-to-end deep learning research project on Nepali Sign Language recognition — curating a 53,000-image dataset and training CNN and Vision Transformer models.",
  },
  {
    year: "2025",
    title: "Teaching Assistant",
    description:
      "Mentored undergraduate engineers as a Teaching Assistant, translating complex concepts into accessible, hands-on learning.",
  },
  {
    year: "2025",
    title: "Freelance Full Stack Developer",
    description:
      "Began building production web and mobile products for clients — owning architecture, delivery, and polished user experiences end to end.",
  },
];

/* ----------------------------- Projects ----------------------------- */
export type Project = {
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  role: string;
  challenges: string;
  results: string;
  tech: string[];
  links: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    name: "Nepali Sign Language Recognition",
    tagline:
      "An end-to-end deep learning system that bridges the communication gap for the Deaf community in Nepal.",
    overview:
      "Created a dataset of 53,000 images covering 59 gesture classes, then built CNN and Vision Transformer models with MediaPipe and OpenCV — integrating text generation and text-to-speech. The research was accepted for publication.",
    problem:
      "Nepali Sign Language is a low-resource language with no high-quality public datasets or accessible recognition tools, leaving the Deaf community underserved by modern AI.",
    solution:
      "Curated a custom 53k-image dataset across 59 classes, trained CNN and Vision Transformer models, and layered MediaPipe hand tracking, OpenCV preprocessing, text generation, and text-to-speech into a real-time accessibility pipeline.",
    role: "Lead researcher & engineer — data collection, model architecture, training, and the end-to-end application.",
    challenges:
      "Building a balanced dataset for visually similar gestures and achieving real-world robustness across lighting and hand variations.",
    results:
      "92% letter-level accuracy and 98% word-recognition accuracy, with research accepted for publication in the KEC Journal.",
    tech: ["Python", "TensorFlow", "Vision Transformer", "CNN", "MediaPipe", "OpenCV"],
    links: [
      { label: "GitHub", href: "#" },
      { label: "Research", href: "#research" },
    ],
  },
  {
    name: "WePark",
    tagline: "A smart parking platform with computer-vision vehicle detection and real-time analytics.",
    overview:
      "A smart city parking solution using YOLO vehicle detection and license-plate OCR, with a Flutter mobile app and a MERN analytics dashboard for real-time parking insights.",
    problem:
      "Urban drivers waste time and fuel searching for parking, while operators lack real-time visibility into occupancy and turnover.",
    solution:
      "Combined YOLO-based vehicle detection and license-plate OCR with a Flutter app for drivers and a MERN dashboard delivering live occupancy and parking analytics.",
    role: "Full stack & computer-vision engineer — detection pipeline, backend APIs, and dashboard.",
    challenges:
      "Reliable plate recognition in varied conditions and streaming detection results to clients with low latency.",
    results:
      "A working real-time pipeline reducing search time and giving operators live occupancy analytics.",
    tech: ["YOLO", "OCR", "Flutter", "MongoDB", "Express", "React", "Node.js"],
    links: [{ label: "Case Study", href: "#" }],
  },
  {
    name: "Vision Board",
    tagline: "A beautiful, drag-and-drop task management application.",
    overview:
      "A polished task management app with a drag-and-drop board, built on React, TypeScript, and Redux with a clean, responsive dashboard experience.",
    problem:
      "Generic task tools feel cluttered and slow; teams want a fast, focused board that is genuinely pleasant to use.",
    solution:
      "Designed a fluid drag-and-drop board with optimistic updates, Redux-managed state, and a refined dashboard UI built in React and TypeScript.",
    role: "Frontend engineer & designer — interaction design, state architecture, and UI.",
    challenges:
      "Smooth, accessible drag-and-drop and predictable state across rapid reordering.",
    results: "A snappy, beautiful board that makes task management feel effortless.",
    tech: ["React", "TypeScript", "Redux", "Drag & Drop", "Tailwind"],
    links: [
      { label: "GitHub", href: "#" },
      { label: "Live Demo", href: "#" },
    ],
  },
  {
    name: "PexelPulse Creative",
    tagline: "A modern company website with premium motion design.",
    overview:
      "A modern, animation-rich company website built with Framer Motion and Tailwind — premium typography, smooth transitions, and tasteful micro-interactions throughout.",
    problem:
      "The brand needed a site that felt as premium and forward-thinking as its work, not a templated agency page.",
    solution:
      "Crafted a bespoke, motion-driven experience with Framer Motion and Tailwind — choreographed reveals, fluid layouts, and refined hover interactions.",
    role: "Frontend engineer & motion designer — layout, animation system, and delivery.",
    challenges: "Keeping rich animation performant and accessible across devices.",
    results: "A standout marketing site that elevates the brand's presence.",
    tech: ["React", "Framer Motion", "Tailwind", "TypeScript"],
    links: [{ label: "Live Site", href: "#" }],
  },
];

/* ----------------------------- Research ----------------------------- */
export const RESEARCH = {
  title: "Nepali Sign Language Letter Detection & Spelling Using Deep Learning",
  status: "Accepted",
  venue: "KEC Journal",
  summary:
    "A pioneering study in computer vision focused on low-resource language inclusion. By curating a custom dataset and leveraging Vision Transformer architectures alongside CNNs, the work achieves high accuracy in static letter detection and word spelling — with accessibility built in through text generation and text-to-speech.",
  highlights: [
    "53k Dataset",
    "59 Classes",
    "92% Letter Accuracy",
    "98% Word Accuracy",
    "Accessibility Features",
    "Vision Transformer",
  ],
} as const;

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
    role: "Freelance Full Stack Developer",
    company: "Mariewise",
    period: "2025 — Present",
    description:
      "Designing and shipping production web and mobile applications end to end — from architecture and APIs to polished, responsive front-ends.",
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
      "Contributed to enterprise application features using the .NET stack, gaining hands-on experience with production engineering practices.",
    highlights: [
      "Built and maintained .NET application features",
      "Collaborated within an agile delivery team",
      "Strengthened backend and database skills",
    ],
  },
];

/* ----------------------------- Skills ----------------------------- */
export type SkillCategory = {
  title: string;
  icon: "ai" | "frontend" | "backend" | "database" | "tools";
  accent: "violet" | "cyan";
  skills: string[];
};

export const SKILLS: SkillCategory[] = [
  {
    title: "Artificial Intelligence",
    icon: "ai",
    accent: "violet",
    skills: ["Vision Transformer", "YOLO", "CNN", "Transfer Learning", "MediaPipe", "OpenCV"],
  },
  {
    title: "Frontend",
    icon: "frontend",
    accent: "cyan",
    skills: ["React", "TypeScript", "Tailwind", "Framer Motion", "shadcn/ui", "Redux"],
  },
  {
    title: "Backend",
    icon: "backend",
    accent: "violet",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication", ".NET"],
  },
  {
    title: "Databases & Tools",
    icon: "database",
    accent: "cyan",
    skills: ["MongoDB", "MySQL", "Git", "VS Code", "Figma"],
  },
];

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
    role: "Campus Director",
    org: "Locus",
    description:
      "Directed campus operations for Nepal's premier engineering tech festival, coordinating large volunteer teams and high-impact events.",
  },
  {
    role: "Mentorship Strategic Co-Lead",
    org: "Women Leaders in Technology",
    description:
      "Designed and led mentorship programs pairing emerging engineers with experienced mentors, with a focus on public speaking and career growth.",
  },
];

export const LEADERSHIP_HIGHLIGHTS = [
  "Workshop facilitation",
  "Public speaking",
  "Mentorship",
  "Community impact",
];

/* ----------------------------- Certifications ----------------------------- */
export type Certification = {
  title: string;
  issuer: string;
};

export const CERTIFICATIONS: Certification[] = [
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { title: "Licensed Computer Engineer", issuer: "Nepal Engineering Council" },
  { title: "WECode Harvard Participant", issuer: "Harvard University" },
  { title: "Grace Hopper India", issuer: "AnitaB.org" },
  { title: "Hackathons", issuer: "Multiple Events" },
];

/* ----------------------------- Beyond Code ----------------------------- */
export type Hobby = {
  label: string;
  icon: "fitness" | "speaking" | "mentorship" | "content" | "photography" | "learning";
};

export const BEYOND_CODE: Hobby[] = [
  { label: "Fitness", icon: "fitness" },
  { label: "Public Speaking", icon: "speaking" },
  { label: "Mentorship", icon: "mentorship" },
  { label: "Content Creation", icon: "content" },
  { label: "Photography", icon: "photography" },
  { label: "Learning", icon: "learning" },
];
