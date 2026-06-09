// Single source of truth for all portfolio content.
// TODO: Replace all placeholder values with your real info.

export const profile = {
  name: "Nidheesh V",
  roles: ["AI Engineer", "Backend Engineer", "Full-Stack Engineer"],
  tagline: "I build systems that think, scale, and ship.",
  location: "Kerala, India",
  bio: [
    "I'm an engineer who sits at the intersection of AI, backend infrastructure, and product. Over the past few years I've shipped LLM-powered features, high-throughput APIs, and real-time data pipelines — often all in the same sprint.",
    "My stack is opinionated: Python for AI/backend, TypeScript for interfaces, PostgreSQL for truth, and whatever CNCF project solves the problem at hand. I care deeply about latency, reliability, and keeping things simple enough that future-me isn't cursing present-me.",
    "When I'm not writing code, I'm probably on a trip, hitting the gym, or doomscrolling about distributed systems at 11 pm. Kerala is home, the internet is my office.",
  ],
  pullQuote:
    "Good engineering is invisible — it's the absence of problems the user never knew could happen.",
  avatar: "/images/avatar.webp", // TODO: replace with real photo
  resume: "/resume.pdf", // TODO: add resume PDF to /public
  links: {
    github: "https://github.com/di-ngan", // TODO
    linkedin: "https://www.linkedin.com/in/nidheesh-v-257858269/", // TODO
    email: "imnidheeshv@gmail.com",
    twitter: "https://twitter.com/nidheeshv", // TODO
  },
};

export type Project = {
  id: string;
  title: string;
  year: number;
  role: string;
  stack: string[];
  summary: string;
  metrics: string[];
  thumbnail: string;
  links: { live?: string; repo?: string; caseStudy?: string };
};

export const projects: Project[] = [
  // {
  //   id: "llm-platform",
  //   title: "LLM Inference Platform",
  //   year: 2024,
  //   role: "Lead Engineer",
  //   stack: ["Python", "FastAPI", "vLLM", "Kubernetes", "Redis"],
  //   summary:
  //     "Multi-tenant LLM serving platform with dynamic batching, model hot-swap, and per-tenant rate limiting. Reduced p95 inference latency by 40%.",
  //   metrics: ["2M req/day", "p95 120ms", "40% latency reduction"],
  //   thumbnail: "/images/project-llm.jpg", // TODO
  //   links: { repo: "https://github.com/nidheeshv/llm-platform" }, // TODO
  // },
  {
    id: "rag-pipeline",
    title: "Production RAG Pipeline",
    year: 2024,
    role: "Backend Engineer",
    stack: ["Python", "LangChain", "pgvector", "FastAPI", "Celery"],
    summary:
      "End-to-end retrieval-augmented generation pipeline with hybrid search (BM25 + vector), automatic re-ranking, and real-time document ingestion.",
    metrics: ["95% retrieval accuracy", "<500ms p99", "RAG Implementation"],
    thumbnail: "/images/project-rag.webp", // TODO
    links: {},
  },
  {
    id: "satellite-tracker",
    title: "Real-Time Satellite Tracing System",
    year: 2025,
    role: "Full-Stack Engineer",
    stack: ["TypeScript", "Mapbox", "React", "FastAPI", "Microservices", "Redis", "SQL", "WebSockets"],
    summary:
      "A web-based satellite tracking application that visualizes real-time satellite positions and orbital trajectories using TLE (Two-Line Element) data. The platform integrates orbital mechanics calculations with interactive 3D Earth visualization",
    metrics: ["60 events/min"],
    thumbnail: "/images/satellite.webp", // TODO
    links: {repo: "https://github.com/di-ngan/satellite-tracker"} // TODO
  },
  {
    id: "face-matcher",
    title: "AI powered Face Matching System",
    year: 2025,
    role: "Full-Stack AI Engineer",
    stack: ["Python", "PostgreSQL", "Redis", "React", "WebSockets", "Microservices", "CV", "DL"],
    summary:
      "Developed an AI-powered facial recognition application that detects, analyzes, and compares facial features to perform identity verification and face matching. The system uses deep learning-based facial embeddings and similarity scoring to identify matching faces through an intuitive web interface.",
    metrics: ["Feature extraction", "Similarity Comparison", "Deep learning-based face embeddings"],
    thumbnail: "/images/face-matcher.webp", // TODO
    links: {repo : "https://github.com/di-ngan/face-matcher"},
  },
  // {
  //   id: "auth-service",
  //   title: "Zero-Trust Auth Service",
  //   year: 2023,
  //   role: "Backend Engineer",
  //   stack: ["Golang", "PostgreSQL", "Redis", "gRPC", "Vault"],
  //   summary:
  //     "Microservice handling authentication, authorization, and secrets management across 12 internal services. Implemented RBAC + ABAC hybrid model.",
  //   metrics: ["12 services integrated", "<5ms auth overhead", "SOC2 compliant"],
  //   thumbnail: "/images/project-auth.jpg", // TODO
  //   links: {},
  // },
  // {
  //   id: "open-source-cli",
  //   title: "devkit — Developer CLI",
  //   year: 2022,
  //   role: "Creator / Maintainer",
  //   stack: ["Python", "Click", "Rich", "Docker"],
  //   summary:
  //     "Open-source CLI tool for spinning up reproducible dev environments with one command. 400+ GitHub stars, used across 3 organisations.",
  //   metrics: ["400+ stars", "3 orgs adopted", "50+ contributors"],
  //   thumbnail: "/images/project-cli.jpg", // TODO
  //   links: { repo: "https://github.com/nidheeshv/devkit" }, // TODO
  // },
];

export type SkillGroup = {
  group: string;
  items: { name: string; level: number }[]; // level 0-100
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", level: 80 },
      // { name: "TypeScript", level: 88 },
      // { name: "Golang", level: 75 },
      { name: "SQL", level: 65 },
      // { name: "Rust", level: 45 },
    ],
  },
  {
    group: "AI / ML",
    items: [
      { name: "LLM Fine-tuning", level: 70 },
      { name: "RAG Systems", level: 85 },
      { name: "LangChain / LlamaIndex", level: 75 },
      { name: "PyTorch", level: 80 },
      { name: "Vector Databases", level: 70 },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "FastAPI", level: 85 },
      // { name: "gRPC / Protobuf", level: 78 },
      { name: "PostgreSQL", level: 80 },
      { name: "Redis", level: 75 },
      // { name: "Kafka", level: 75 },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      // { name: "Kubernetes", level: 80 },
      { name: "Docker", level: 75 },
      // { name: "Terraform", level: 72 },
      { name: "AWS", level: 50 },
      { name: "GitHub Actions", level: 65 },
      { name: "GCP", level: 75 }
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "Next.js / React", level: 75 },
      { name: "Tailwind CSS", level: 65 },
      // { name: "GraphQL", level: 70 },
    ],
  },
];

export const radarCategories = [
  { subject: "AI / ML", value: 80 },
  { subject: "Backend", value: 85 },
  { subject: "Frontend", value: 70 },
  { subject: "Infra", value: 75 },
  { subject: "Systems", value: 70 },
];

export const headlineStats = [
  { label: "Years coding", value: 3, max: 10 },
  // { label: "Open source", value: 70, max: 100 },
  { label: "AI/ML focus", value: 85, max: 100 },
];

export type Experience = {
  id: string;
  role: string;
  org: string;
  start: string;
  end: string | null;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    id: "current",
    role: "Open To Work",
    org: "", // TODO
    start: "2026-05",
    end: null,
    highlights: [
      "Led design and implementation of a multi-tenant LLM inference platform serving 2M requests/day.",
      "Built production RAG pipeline with 95% retrieval accuracy used in flagship product.",
      "Reduced infrastructure cost by 30% via dynamic batching and request deduplication.",
    ],
  },
  {
    id: "prev1",
    role: "Technical Lead / AI Engineer",
    org: "X Boson AI PVT LTD", // TODO
    start: "2023-08",
    end: "2026-04",
    highlights: [
      "Designed zero-trust auth service integrated across 12 microservices.",
      "Built real-time analytics pipeline ingesting 500k events/minute.",
      "Mentored 3 junior engineers; introduced service-mesh observability patterns.",
    ],
  },
  // {
  //   id: "prev2",
  //   role: "Software Engineer",
  //   org: "TODO: Earlier Company", // TODO
  //   start: "2020-07",
  //   end: "2021-05",
  //   highlights: [
  //     "Developed REST/gRPC APIs serving 1M daily active users.",
  //     "Improved query performance 60% through indexing strategy and connection pooling.",
  //   ],
  // },
];

export type Interest = {
  id: string;
  label: string;
  icon: string;
  description: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  xp: number;
};

export const interests: Interest[] = [
  // {
  //   id: "oss",
  //   label: "Open-Source Contributor",
  //   icon: "🛠",
  //   description: "400+ stars, contributions to 10+ repos",
  //   rarity: "epic",
  //   xp: 4200,
  // },
  {
    id: "coder",
    label: "Coding",
    icon: "🛠",
    description: "Fun projects, Freelance gigs, Open source",
    rarity: "epic",
    xp: 4200,
  },
  {
    id: "baller",
    label: "Football Player",
    icon: "🏃",
    description: "Colleege team player, local amateur league",
    rarity: "rare",
    xp: 3100,
  },
  {
    id: "traveler",
    label: "Traveler",
    icon: "✈",
    description: "Exploring new places, trying local cuisines, cultural immersion",
    rarity: "common",
    xp: 2800,
  },
  {
    id: "photography",
    label: "Photographer",
    icon: "📷",
    description: "Landscape,people & street, Mobile photography",
    rarity: "common",
    xp: 1500,
  },
  {
    id: "reading",
    label: "Technical Reader",
    icon: "📚",
    description: "Blogs and technical articles",
    rarity: "epic",
    xp: 3900,
  },
  {
    id: "coffee",
    label: "Pour-Over Enthusiast",
    icon: "☕",
    description: "V60 or nothing, Espresso Shots",
    rarity: "legendary",
    xp: 9001,
  },
];

export const contact = {
  email: "nidheeshvrealme@gmail.com",
  calendarUrl: "", // TODO: add Calendly/Cal.com URL
  socials: [
    { platform: "GitHub", url: "https://github.com/di-ngan", handle: "@di-ngan" }, // TODO
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/nidheesh-v-257858269/", handle: "nidheesh-v" }, // TODO
    { platform: "Twitter", url: "https://twitter.com/nidheeshv", handle: "@nidheeshv" }, // TODO
  ],
};
