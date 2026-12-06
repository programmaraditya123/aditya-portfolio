export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  badge: string;
  category: "SaaS & Workspace" | "Flagship Ecosystem" | "Studio & Services" | "Company";
  status: "Live" | "Flagship";
  url: string;
  displayUrl: string;
  tagline: string;
  summary: string;
  problemSolved: string;
  architectureNote: string;
  accent: "cyan" | "indigo" | "emerald" | "silver";
  capabilities: {
    title: string;
    detail: string;
  }[];
  techStack: string[];
  idealFor: string[];
  metrics: {
    value: string;
    label: string;
  }[];
}

export interface ServiceItem {
  id: string;
  icon: string;
  tag: string;
  title: string;
  summary: string;
  deliverables: string[];
  accent: "cyan" | "purple" | "emerald" | "neutral";
  featured?: boolean;
  turnaround: string;
}

export const CONTACT_INFO = {
  founderName: "Aditya",
  companyName: "Vidorahub",
  phone: "9728654257",
  phoneFormatted: "+91 9728654257",
  phoneHref: "tel:+919728654257",
  whatsappHref: "https://wa.me/919728654257",
  email: "adi4255saini@gmail.com",
  emailHref: "mailto:adi4255saini@gmail.com",
  location: "India · Global Remote Delivery",
  availability: "Open for Product Collaborations & Client Projects",
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "orbit",
    slug: "orbit",
    name: "Orbit by Vidorahub",
    badge: "CORE SAAS PLATFORM",
    category: "SaaS & Workspace",
    status: "Flagship",
    url: "https://orbit.vidorahub.com",
    displayUrl: "orbit.vidorahub.com",
    tagline: "Unified operational command center & intelligent digital workspace.",
    summary:
      "Orbit is Vidorahub's flagship workspace and execution platform designed to bring workflows, team operations, automation, and AI-assisted productivity into one cohesive orbital interface.",
    problemSolved:
      "Modern builders and service teams waste hours context-switching between fragmented dashboards, trackers, and disconnected AI tools. Orbit consolidates execution, clarity, and intelligent assistance in one fast system.",
    architectureNote:
      "Engineered on a low-latency Next.js edge frontend backed by modular API pipelines, structured state orchestration, and context-aware AI automation hooks.",
    accent: "cyan",
    capabilities: [
      {
        title: "Unified Command Workspace",
        detail: "Centralizes operations, active initiatives, and live execution streams in a single distraction-free view.",
      },
      {
        title: "AI-Native Workflow Assist",
        detail: "Built-in intelligent synthesis, smart structuring, and automated operational summaries.",
      },
      {
        title: "High-Speed Edge Performance",
        detail: "Sub-second navigation and responsive UI engineered for daily heavy usage across devices.",
      },
      {
        title: "Modular Team Scalability",
        detail: "Designed to adapt seamlessly from solo founders to distributed product and client teams.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "React", "AI Workflows", "Tailwind CSS", "Cloud Edge"],
    idealFor: ["Founders & Operators", "Product & Engineering Teams", "Digital Agencies", "High-Output Creators"],
    metrics: [
      { value: "orbit.vidorahub.com", label: "Live Production Domain" },
      { value: "AI-First", label: "Core Architecture" },
    ],
  },
  {
    id: "vidorahub",
    slug: "vidorahub",
    name: "Vidorahub",
    badge: "MAIN ECOSYSTEM",
    category: "Flagship Ecosystem",
    status: "Live",
    url: "https://www.vidorahub.com",
    displayUrl: "vidorahub.com",
    tagline: "The central AI-first product ecosystem for creators, teams, and modern businesses.",
    summary:
      "Vidorahub is the parent venture and gateway connecting our suite of software products, AI experiments, and engineering initiatives under one unified brand.",
    problemSolved:
      "Bridges the gap between experimental AI capability and dependable, design-forward software products that people can immediately adopt in real workflows.",
    architectureNote:
      "Multi-domain ecosystem architecture sharing unified design tokens, fast static/edge rendering, and interconnected product routing.",
    accent: "indigo",
    capabilities: [
      {
        title: "Ecosystem Gateway",
        detail: "Single launchpad to discover Vidorahub platforms including Orbit, Studio, and upcoming AI tools.",
      },
      {
        title: "Product-Led Innovation",
        detail: "Continuous R&D translating agentic AI, RAG, and full-stack engineering into usable software.",
      },
      {
        title: "Unified Brand & UX",
        detail: "Consistent, high-craft interface standards across every subdomain and customer touchpoint.",
      },
      {
        title: "Partner & Enterprise Readiness",
        detail: "Built to support both self-serve users and custom enterprise integrations.",
      },
    ],
    techStack: ["Next.js App Router", "TypeScript", "AI Systems", "Distributed Subdomains", "Modern Cloud"],
    idealFor: ["Early Adopters", "Tech Businesses", "Creators & Builders", "Strategic Partners"],
    metrics: [
      { value: "4+", label: "Connected Properties" },
      { value: "24/7", label: "Global Cloud Availability" },
    ],
  },
  {
    id: "studio",
    slug: "vidorahub-studio",
    name: "Vidorahub Studio",
    badge: "SERVICE & PRODUCT STUDIO",
    category: "Studio & Services",
    status: "Live",
    url: "https://studio.vidorahub.com",
    displayUrl: "studio.vidorahub.com",
    tagline: "Creative engineering studio building high-impact web platforms, AI integrations & MVPs.",
    summary:
      "Vidorahub Studio is our client-facing digital product studio — transforming founder ideas and business requirements into production-grade websites, web apps, and AI-powered systems.",
    problemSolved:
      "Businesses struggle to find one partner that combines elite UI/UX craft, serious full-stack engineering, and practical AI integration without agency bloat.",
    architectureNote:
      "Rapid sprint delivery architecture combining reusable battle-tested Next.js modules, scalable backend APIs, and custom AI pipelines.",
    accent: "emerald",
    capabilities: [
      {
        title: "Custom Web Platforms",
        detail: "Bespoke websites, SaaS dashboards, and conversion-focused product experiences.",
      },
      {
        title: "Production AI Integration",
        detail: "Custom chatbots, RAG search over company docs, automated lead/ops agents, and LLM APIs.",
      },
      {
        title: "Idea-to-Launch MVPs",
        detail: "Rapid architecture, design, build, and deployment to get startups live in weeks.",
      },
      {
        title: "End-to-End Ownership",
        detail: "From architecture planning and interface design to cloud hosting and ongoing optimization.",
      },
    ],
    techStack: ["Next.js", "React", "FastAPI", "Python", "OpenAI / Gemini", "PostgreSQL"],
    idealFor: ["Startups Launching MVPs", "SMEs Automating Operations", "Brands Upgrading Web Presence", "Funded Teams Scaling Fast"],
    metrics: [
      { value: "2-6 Wks", label: "Typical MVP Delivery" },
      { value: "Full-Stack", label: "Design to Cloud" },
    ],
  },
  {
    id: "about-vidorahub",
    slug: "about-vidorahub",
    name: "About Vidorahub",
    badge: "MISSION & STORY",
    category: "Company",
    status: "Live",
    url: "https://about.vidorahub.com",
    displayUrl: "about.vidorahub.com",
    tagline: "The founder story, long-term vision, and engineering principles behind Vidorahub.",
    summary:
      "A dedicated space detailing Vidorahub's mission, how Aditya is building an AI-native company from the ground up, and the roadmap shaping our upcoming releases.",
    problemSolved:
      "Gives partners, clients, and collaborators transparent insight into our values, engineering culture, and long-term product direction.",
    architectureNote:
      "Editorial-grade web architecture focused on typography, clarity, and narrative storytelling.",
    accent: "silver",
    capabilities: [
      {
        title: "Founder Manifesto",
        detail: "Why Vidorahub exists and our commitment to pragmatic, high-craft software.",
      },
      {
        title: "Ecosystem Roadmap",
        detail: "Transparent view into how Orbit, Studio, and new AI products fit together.",
      },
      {
        title: "Engineering Principles",
        detail: "Speed, clarity, clean systems, and measurable real-world utility.",
      },
      {
        title: "Collaboration Channels",
        detail: "Open pathways for partnerships, technical advisory, and product feedback.",
      },
    ],
    techStack: ["Next.js", "Editorial Design", "TypeScript", "Responsive Motion"],
    idealFor: ["Partners & Investors", "Prospective Clients", "Community & Collaborators"],
    metrics: [
      { value: "Founder-Led", label: "Direct Execution" },
      { value: "100%", label: "In-House Engineering" },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    icon: "globe",
    tag: "01 // WEB ENGINEERING",
    title: "Custom Web Development",
    summary:
      "High-speed websites, modern web applications, SaaS portals, and e-commerce platforms built with Next.js, React, and clean responsive architecture.",
    deliverables: [
      "Marketing Websites & Interactive Portfolios",
      "Full-Stack SaaS & Admin Dashboards",
      "SEO, Core Web Vitals & Edge Deployment",
    ],
    accent: "cyan",
    turnaround: "1–4 Weeks",
  },
  {
    id: "ai-integration",
    icon: "sparkles",
    tag: "02 // APPLIED AI",
    title: "AI Integration & Agents",
    summary:
      "Embed practical intelligence directly into your business — from custom RAG knowledge assistants and multi-agent automations to LLM workflow APIs.",
    deliverables: [
      "Custom RAG & Document Intelligence",
      "Autonomous Workflows & Support Copilots",
      "OpenAI, Gemini & Open-Model Pipelines",
    ],
    accent: "purple",
    featured: true,
    turnaround: "2–5 Weeks",
  },
  {
    id: "fullstack-saas",
    icon: "terminal",
    tag: "03 // PRODUCT BUILDS",
    title: "Full-Stack MVP & SaaS",
    summary:
      "Go from raw concept to revenue-ready software product with end-to-end product architecture, auth, billing, databases, and scalable cloud hosting.",
    deliverables: [
      "Database Schema & Backend APIs",
      "Authentication, Roles & Payments",
      "Production CI/CD & Monitoring",
    ],
    accent: "emerald",
    turnaround: "3–6 Weeks",
  },
  {
    id: "backend-cloud",
    icon: "cpu",
    tag: "04 // INFRASTRUCTURE",
    title: "APIs, Backend & Cloud",
    summary:
      "Resilient backend systems engineered in Python (FastAPI/Django), Node.js, and Go with vector databases, queues, and containerized deployments.",
    deliverables: [
      "High-Throughput REST & GraphQL APIs",
      "Vector DBs (Pinecone / Weaviate / pgvector)",
      "Docker, Cloud & Performance Tuning",
    ],
    accent: "neutral",
    turnaround: "2–4 Weeks",
  },
  {
    id: "ui-ux",
    icon: "layers",
    tag: "05 // DESIGN SYSTEMS",
    title: "UI/UX & Frontend Craft",
    summary:
      "Distinctive, modern interfaces with thoughtful motion, component libraries, and conversion-focused user journeys tailored to your brand.",
    deliverables: [
      "Interactive Prototypes & Design Systems",
      "Motion-Rich Responsive Frontends",
      "Accessibility & Cross-Device Polish",
    ],
    accent: "cyan",
    turnaround: "1–3 Weeks",
  },
  {
    id: "consulting",
    icon: "strategy",
    tag: "06 // ADVISORY",
    title: "Technical Consulting & Support",
    summary:
      "Hands-on architecture reviews, AI adoption strategy, legacy codebase modernization, and ongoing technical partnership for growing teams.",
    deliverables: [
      "AI Readiness & Architecture Audits",
      "Codebase Refactoring & Speedups",
      "Dedicated Monthly Retainer Support",
    ],
    accent: "neutral",
    turnaround: "Flexible",
  },
];

export const TECH_STACKS = [
  {
    icon: "code",
    title: "Languages",
    items: ["TypeScript / JavaScript", "Python / C++ / Rust", "Go / SQL / GraphQL"],
  },
  {
    icon: "layers",
    title: "Web & Cloud",
    items: ["Next.js / React / Tailwind", "FastAPI / Node.js / Django", "Docker / Kubernetes / Vercel"],
  },
  {
    icon: "neurology",
    title: "AI & Data Stack",
    items: ["OpenAI / Gemini / LangChain", "PyTorch / HuggingFace", "Pinecone / Weaviate / PostgreSQL"],
  },
];

export const AI_EXPERTISE = [
  {
    kicker: "01 // AUTOMATION",
    title: "Agentic AI Systems",
    copy: "Autonomous multi-agent pipelines that plan, invoke tools, verify outputs, and automate complex operational workflows reliably.",
  },
  {
    kicker: "02 // RETRIEVAL",
    title: "Production RAG Engines",
    copy: "Hybrid semantic + keyword retrieval architectures grounded in your proprietary documents with low latency and verifiable citations.",
  },
  {
    kicker: "03 // PRODUCTIZATION",
    title: "Full-Stack AI Delivery",
    copy: "Turning raw models into polished, user-ready SaaS products like Orbit and client platforms with streaming UI, auth, and telemetry.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    detail: "We align on business goals, user flows, and technical requirements within 24–48 hours.",
  },
  {
    step: "02",
    title: "Architecture & UI",
    detail: "System blueprints, database models, and interactive UI direction before heavy engineering.",
  },
  {
    step: "03",
    title: "Sprint Engineering",
    detail: "Rapid weekly builds with live staging links so you test real progress continuously.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    detail: "Production deployment, performance audits, analytics, and ongoing growth support.",
  },
];

export const TIMELINE = [
  {
    year: "2026 - Present",
    title: "Founder, Vidorahub & Orbit",
    copy: "Scaling Vidorahub's product ecosystem (vidorahub.com & orbit.vidorahub.com) while leading custom web & AI engineering engagements for clients.",
  },
  {
    year: "2023 - 2026",
    title: "B.Tech CS Engineering",
    copy: "Specialized in Artificial Intelligence, High Performance Computing, and modern distributed full-stack systems. 9.8 CGPA.",
  },
];

export const CASE_ARCHITECTURE = [
  {
    id: "orbit-blueprint",
    number: "Product Architecture 01",
    title: "Orbit: Unified AI Operational Workspace",
    perspective: "Founder Product // orbit.vidorahub.com",
    challenge:
      "Teams juggle disconnected tools for planning, execution, and AI assistance, losing momentum across fragmented tabs.",
    copy: "Built a unified orbital workspace combining fast edge-rendered views, modular workflow blocks, and embedded AI synthesis to turn scattered inputs into structured execution.",
    accent: "cyan" as const,
    stats: [
      { value: "Live", label: "orbit.vidorahub.com" },
      { value: "<50ms", label: "Edge UI Transitions" },
    ],
    visual: "architecture" as const,
  },
  {
    id: "rag-client-engine",
    number: "Client Solution 02",
    title: "Enterprise RAG & Web Intelligence Suite",
    perspective: "Service Delivery // AI Integration",
    challenge:
      "Service businesses and SaaS platforms need accurate AI answers grounded in private knowledge without hallucinations or sluggish latency.",
    copy: "Engineered a hybrid vector + structured retrieval pipeline paired with a custom Next.js streaming dashboard, enabling instant citation-backed insights and workflow automation.",
    accent: "purple" as const,
    stats: [
      { value: "99.2%", label: "Grounded Accuracy" },
      { value: "3x", label: "Faster Ops Throughput" },
    ],
    visual: "retrieval" as const,
  },
];
