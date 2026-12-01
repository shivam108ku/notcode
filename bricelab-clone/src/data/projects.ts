export type ShapeId = "shoro" | "nearestLibrary" | "brainrot" | "strikes";

export interface ProjectMeta {
  id: "shoro" | "nearest-library" | "brainrot" | "strikes";
  title: string;
  kind: "Work" | "Startup" | "Play Store" | "Internship";
  shape: ShapeId;
}

export interface ProjectDetailCopy {
  headline: string;
  line: string;
  highlights: string[];
  tags: string[];
  captions: string[];
  client?: string;
  role: string;
  year: string;
  what: string;
  live?: string;
}

export interface MediaClip {
  kind: "video" | "image";
  width: number;
  height: number;
  duration: number;
}

export const SITE_AUTHOR = "Shivam Kumar";
export const SITE_OWNER = SITE_AUTHOR;

export function preloadAllProjectsMedia() {
  if (typeof document === "undefined") return;
  for (const [key, item] of Object.entries(MEDIA_CLIPS)) {
    if (item.kind === "video") {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "video";
      link.href = `/media/${key}.mp4`;
      document.head.appendChild(link);
    }
  }
}

export const PROJECTS: ProjectMeta[] = [
  { id: "shoro", title: "SHORO AI", kind: "Work", shape: "shoro" },
  { id: "nearest-library", title: "NEAREST LIBRARY", kind: "Startup", shape: "nearestLibrary" },
  { id: "brainrot", title: "BRAINROT", kind: "Play Store", shape: "brainrot" },
  { id: "strikes", title: "STRIKES", kind: "Internship", shape: "strikes" },
];

export const PROJECT_COPY: Record<ProjectMeta["id"], ProjectDetailCopy> = {
  shoro: {
    headline: "MCP tool-calling AI agents & sub-3s Agentic RAG at Shoro AI.",
    line: "Current Full Stack AI engineering work at Shoro AI — architecting Model Context Protocol (MCP) agent servers, autonomous tool-calling pipelines, Agentic RAG (LangChain, Pinecone, OpenAI), Mem0 memory, and a REST + GraphQL Apollo mesh on Next.js 15 & Cloudflare Workers.",
    highlights: [
      "Architecting Model Context Protocol (MCP) servers & multi-agent AI workflows enabling autonomous tool calling, dynamic context retrieval, and adaptive study coaching.",
      "Engineered an Agentic RAG pipeline with LangChain, Pinecone vector DB, and OpenAI embeddings with LLM query rewriting, cutting response times to sub-3s.",
      "Built a conversational AI tutor featuring a Mem0 persistent memory layer, real-time streaming responses, and adaptive quizzes driven by learner telemetry.",
      "Designed a dual API architecture (REST + GraphQL via Apollo Server) with a shared service layer, Clerk Auth, Redux Toolkit, and 50K+ localized routes on Cloudflare Workers.",
    ],
    tags: ["MCP & AI Agents", "Agentic RAG", "Next.js 15 · Workers", "GraphQL · Mem0"],
    captions: ["MCP Multi-Agent Runtime", "Sub-3s Agentic RAG Mesh", "Mem0 Adaptive AI Tutor", "Dual REST + GraphQL Edge"],
    client: "Shoro AI (Canada · Remote)",
    role: "Full Stack Engineer (Current)",
    year: "Apr 2026 – Now",
    what: "Work Exp · MCP & Agents",
    live: "https://www.shoro.ai/us",
  },
  "nearest-library": {
    headline: "Multi-tenant SaaS & live seat-map engine powering real study spaces.",
    line: "Founded and shipped a production mobile SaaS on Google Play Store & web (nearestlibrary.in) with React Native, Expo, Node.js, Express, MongoDB, Firebase FCM, Redis caching, and Gemini AI — onboarding 10+ paying libraries.",
    highlights: [
      "Founded and shipped a production SaaS app on Google Play Store & nearestlibrary.in onboarding 10+ libraries and generating active paid subscriptions.",
      "Architected a multi-tenant Super Admin console for library owners to manage seat allocations, student registrations, fee records, and attendance.",
      "Engineered an interactive seat-map engine with live grid/list availability and one-tap bookings wired to Firebase FCM and Twilio SMS alerts.",
      "Built a zero-update Remote Festival Animation System with Rive vectors on Firebase Hosting, JWT + Expo SecureStore, Redis caching, and Gemini AI.",
    ],
    tags: ["Own Startup", "React Native · Expo", "Multi-Tenant SaaS", "Play Store"],
    captions: ["Interactive Seat-Map Engine", "Multi-Tenant Super Admin", "OTA Rive Festival System", "JWT + Redis + Gemini Core"],
    client: "Own Startup",
    role: "Founder · Full Stack Mobile",
    year: "Aug 2026 – Now",
    what: "Own Startup · SaaS",
    live: "https://www.nearestlibrary.in/",
  },
  brainrot: {
    headline: "Stop doomscrolling with a live short-video swipe counter & habit meter.",
    line: "Published on Google Play Store (com.shivam.brainrot), BrainRot monitors mindless Instagram Reels, YouTube Shorts, TikTok, and Spotlight swipes in real time with smart daily caps and focus streaks.",
    highlights: [
      "Live Reel & Shorts counter automatically tracks every short-form video swipe across Instagram Reels, YouTube Shorts, TikTok, and Snapchat Spotlight.",
      "Visualizes daily focus drain through a real-time Brainrot meter and live swipe tracker.",
      "Custom daily limits & smart alerts issue gentle nudges or hard stops before endless scrolling takes over.",
      "Daily, weekly, and monthly consumption analytics and streaks help build intentional digital habits.",
    ],
    tags: ["Google Play", "Android", "Habit Tracker", "Digital Wellbeing"],
    captions: ["Live Swipe Counter", "Real-Time Brainrot Meter", "Daily Caps & Smart Alerts", "Focus Analytics & Streaks"],
    client: "Google Play Release",
    role: "Creator · Mobile Engineer",
    year: "2026",
    what: "Play Store App",
    live: "https://play.google.com/store/apps/details?id=com.shivam.brainrot",
  },
  strikes: {
    headline: "High-concurrency learning portal, batched Judge0 engine & low-latency video.",
    line: "Built at Coder Army with React.js, Node.js, Docker, TP Stream API, and multi-layer caching — serving 5,000+ learners, 800+ concurrent video streams, and 60% lower Judge0 execution cost.",
    highlights: [
      "Led frontend and backend architecture for Strikes using React.js and Node.js, boosting user engagement by 70% and onboarding 800+ active learners.",
      "Optimized Judge0 API execution with test-case batching, cutting token consumption by 60% and reducing platform operating overhead.",
      "Architected a scalable microservices backend integrating TP Stream API for low-latency video streaming supporting 800+ concurrent active users.",
      "Revamped the core portal with Docker containerization and multi-layer caching, delivering 50% overall performance gain and 40% faster page loads for 5,000+ users.",
    ],
    tags: ["React.js · Node.js", "Microservices", "Judge0 · Docker", "5,000+ Users"],
    captions: ["Strikes Learning Platform", "Batched Judge0 Runner", "TP Stream Microservices", "Docker + Multi-Layer Cache"],
    client: "Coder Army (Remote)",
    role: "Full Stack Developer Intern",
    year: "Aug 2025 – Now",
    what: "Work Exp · Internship",
    live: "https://strikes.in/",
  },
};

export const MEDIA_CLIPS: Record<string, MediaClip> = {};

export const EXPERIENCE_ITEMS = [
  {
    company: "Shoro AI",
    url: "https://www.shoro.ai/us",
    role: "Full Stack Engineer",
    period: "Apr 2026 – Present",
    location: "Canada (Remote)",
    bullets: PROJECT_COPY.shoro.highlights,
  },
  {
    company: "Coder Army (Strikes)",
    url: "https://strikes.in/",
    role: "Full Stack Developer Intern",
    period: "Aug 2025 – Present",
    location: "Remote",
    bullets: PROJECT_COPY.strikes.highlights,
  },
];

export const RESUME_PROJECTS = [
  {
    title: "Nearest Library [Own Startup]",
    stack: "React Native, Expo, Node.js, Express, MongoDB, Firebase",
    period: "Aug 2026 – Present",
    url: "https://www.nearestlibrary.in/",
    bullets: PROJECT_COPY["nearest-library"].highlights,
  },
  {
    title: "BrainRot: Stop Doomscrolling [Google Play]",
    stack: "Android · Accessibility & Usage Analytics · Smart Limit Engine",
    period: "2026 · com.shivam.brainrot",
    url: "https://play.google.com/store/apps/details?id=com.shivam.brainrot",
    bullets: PROJECT_COPY.brainrot.highlights,
  },
];

export const ABOUT_COPY = {
  headline: "Shipping full-stack AI systems, mobile SaaS & 3D web.",
  intro:
    "Full Stack Engineer from Varanasi, India building sub-3s Agentic RAG systems, multi-tenant mobile startups, and real-time WebGPU experiences.",
  bio: [
    "I'm Shivam Kumar, a Full Stack Engineer & MCA candidate at Dr. A.P.J. Abdul Kalam Technical University (AKTU, 80%). I architect production systems spanning Next.js 15, Cloudflare Workers, GraphQL/REST microservices, Agentic RAG pipelines, and React Native apps.",
    "Currently building AI exam-prep at Shoro AI, scaling Strikes at Coder Army, and growing Nearest Library & BrainRot on the Google Play Store.",
  ],
  availability: "Available for Full Stack & AI Engineering roles",
  email: "shivam108ku@gmail.com",
  phone: "+91 9355225925",
  location: "Varanasi, Uttar Pradesh, India",
  education: {
    degree: "Master of Computer Applications (MCA)",
    score: "80%",
    school: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    period: "2025 – 2027",
    location: "Uttar Pradesh, India",
  },
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/shivam-kumar108"],
    ["GitHub", "https://github.com/shivam108ku"],
    ["Nearest Library", "https://www.nearestlibrary.in/"],
    ["BrainRot · Play Store", "https://play.google.com/store/apps/details?id=com.shivam.brainrot"],
    ["Shoro AI", "https://www.shoro.ai/us"],
    ["Strikes", "https://strikes.in/"],
  ] as const,
  skills: [
    ["Languages", ["JavaScript", "TypeScript", "Python", "HTML / CSS"]],
    ["Frontend", ["Next.js 15", "React 19", "React Native", "Expo", "Redux Toolkit", "Tailwind CSS", "NativeWind", "Framer Motion", "Socket.io", "Three.js / WebGPU"]],
    ["Backend", ["Node.js", "Express.js", "GraphQL", "Apollo Server", "REST APIs", "Microservices"]],
    ["AI / ML", ["LangChain", "Pinecone", "OpenAI API", "Gemini AI", "Agentic RAG Pipelines", "Mem0"]],
    ["Databases & Cloud", ["MongoDB", "Mongoose", "Redis", "Cloudflare Workers", "Firebase (FCM & Hosting)", "Docker"]],
    ["Tools & Practices", ["Git & GitHub", "Clerk Auth", "EAS Build", "Postman", "Multi-Tenant SaaS", "System Design", "CI/CD"]],
  ] as [string, string[]][],
};

export const READOUT_CLASS =
  "font-readout text-[11px] leading-[1.5] font-medium tracking-[0.08em] uppercase";
export const DISPLAY_LINE_CLASS =
  "font-display leading-[0.9] font-extralight tracking-[-0.02em] whitespace-nowrap";
export const TEXT_TRIM_CLASS =
  "[text-box:trim-both_cap_alphabetic] supports-[text-box:trim-both_cap_alphabetic]:py-[5px]";
export const padIndex = (index: number) => String(index + 1).padStart(2, "0");
