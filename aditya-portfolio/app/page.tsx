"use client";

import { type ReactNode, useEffect } from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Tech", href: "#tech" },
  { label: "Vidorahub", href: "#vidorahub" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#timeline" },
];

const techStacks = [
  {
    icon: "code",
    title: "Languages",
    items: ["Python / C++ / Rust", "TypeScript / Go", "SQL / GraphQL"],
  },
  {
    icon: "layers",
    title: "Frameworks",
    items: ["Next.js / React", "FastAPI / Django", "Docker / Kubernetes"],
  },
  {
    icon: "neurology",
    title: "AI Stack",
    items: ["PyTorch / LangChain", "HuggingFace / OpenAI", "Pinecone / Weaviate"],
  },
];

const vidorahubProducts = [
  {
    title: "Vidorahub",
    href: "https://www.vidorahub.com",
    copy: "The main Vidorahub platform for discovering the company, its products, and the AI-first ecosystem being built for creators, teams, and businesses.",
  },
  {
    title: "About Vidorahub",
    href: "https://about.vidorahub.com",
    copy: "A dedicated home for Vidorahub's story, mission, founder vision, and the product direction behind the wider Vidorahub universe.",
  },
  {
    title: "Vidorahub Studio",
    href: "https://studio.vidorahub.com",
    copy: "A creative product studio focused on building modern digital experiences, AI-powered tools, and full-stack products from idea to launch.",
  },
];

const expertise = [
  {
    kicker: "01 // AUTOMATION",
    title: "Agentic AI",
    copy: "Designing autonomous multi-agent systems that reason, plan, and execute complex workflows with human-level precision.",
  },
  {
    kicker: "02 // SEARCH",
    title: "RAG Systems",
    copy: "Implementing Retrieval Augmented Generation architectures for production-grade, context-aware large language model applications.",
  },
  {
    kicker: "03 // PERCEPTION",
    title: "Computer Vision",
    copy: "Building advanced spatial intelligence models for object detection, segmentation, and real-time visual processing.",
  },
];

const caseStudies = [
  {
    number: "Case Study 01",
    title: "Nexus AI: Agentic Workflow Orchestrator",
    challenge:
      "Overcoming critical bottlenecks in autonomous code generation and validation cycles within large-scale repositories.",
    copy: "Implemented a sophisticated hierarchical agent topology leveraging a central Architect node to govern specialized worker agents, ensuring structural integrity and high-fidelity code output.",
    accent: "blue",
    stats: [
      { value: "40%", label: "Reduction in Lead Time" },
      { value: "92%", label: "Success Rate" },
    ],
    visual: "architecture",
  },
  {
    number: "Case Study 02",
    title: "QuantForge: Financial Intelligence Engine",
    challenge:
      "Extracting trustworthy signals from fragmented research, filings, and high-frequency financial streams.",
    copy: "Developed a high-performance RAG system utilizing custom embedding fine-tuning and a hybrid retrieval architecture to achieve near real-time intelligence for proprietary financial datasets.",
    accent: "purple",
    stats: [
      { value: "99.2%", label: "Retrieval Accuracy" },
      { value: "<15ms", label: "Search Latency" },
    ],
    visual: "retrieval",
  },
];

const services = [
  {
    icon: "precision_manufacturing",
    title: "Agentic AI Architecture",
    copy: "End-to-end development of autonomous multi-agent systems designed for complex reasoning and operational efficiency.",
    accent: "blue",
    features: ["Multi-Agent Orchestration", "Reasoning Engine Design", "Custom LLM Fine-Tuning"],
  },
  {
    icon: "terminal",
    title: "Full-Stack AI Products",
    copy: "Scalable SaaS products with native AI integration, from vector database design to high-performance frontends.",
    accent: "purple",
    features: ["Custom RAG Pipelines", "Vector DB Architecture", "Next.js AI Integration"],
    featured: true,
  },
  {
    icon: "strategy",
    title: "Technical Consulting",
    copy: "Advisory services for AI strategy, architecture audits, and technical leadership for scaling engineering teams.",
    accent: "neutral",
    features: ["AI Infrastructure Audits", "Tech Stack Optimization", "CTO-as-a-Service"],
  },
];

const timeline = [
  {
    year: "2026 - Present",
    title: "Founder, Vidorahub & Lead Engineer",
    copy: "Building Vidorahub's AI-first product ecosystem, from full-stack platforms to creative studio experiences.",
  },
  {
    year: "2023 - 2026",
    title: "B.Tech CS Engineering",
    copy: "Specializing in Artificial Intelligence and High Performance Computing. 9.8 CGPA.",
  },
  // {
  //   year: "2020",
  //   title: "First AI Deployment",
  //   copy: "Launched an automated computer vision tool for defect detection in industrial manufacturing.",
  // },
];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    code: (
      <>
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </>
    ),
    layers: (
      <>
        <path d="m12 2 10 5-10 5L2 7l10-5Z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </>
    ),
    neurology: (
      <>
        <path d="M9 3a4 4 0 0 0-4 4v2.2A4.8 4.8 0 0 0 7 18h2" />
        <path d="M15 3a4 4 0 0 1 4 4v2.2A4.8 4.8 0 0 1 17 18h-2" />
        <path d="M9 8h6" />
        <path d="M8 13h8" />
        <path d="M12 18v4" />
        <path d="M9 22h6" />
      </>
    ),
    hub: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="5" r="2" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="m7 7 3 3" />
        <path d="m17 7-3 3" />
        <path d="m7 17 3-3" />
        <path d="m17 17-3-3" />
      </>
    ),
    precision_manufacturing: (
      <>
        <path d="M4 14h6l2-4 2 4h6" />
        <path d="M5 14v6h14v-6" />
        <path d="M8 14V8a4 4 0 0 1 8 0v6" />
        <path d="M9 20v-3" />
        <path d="M15 20v-3" />
      </>
    ),
    terminal: (
      <>
        <path d="m4 7 5 5-5 5" />
        <path d="M12 19h8" />
      </>
    ),
    strategy: (
      <>
        <path d="M4 19V5" />
        <path d="M4 7h11l-2 4 2 4H4" />
        <path d="M18 19v-7" />
        <circle cx="18" cy="8" r="3" />
      </>
    ),
    check_circle: (
      <>
        <path d="m9 12 2 2 4-5" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    expand_more: <path d="m6 9 6 6 6-6" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={`inline-block h-6 w-6 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name] ?? paths.code}
    </svg>
  );
}

function RevealAndMagneticEffects() {
  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    revealNodes.forEach((node) => observer.observe(node));

    const magneticNodes = Array.from(document.querySelectorAll<HTMLElement>(".magnetic-effect"));
    const cleanups = magneticNodes.map((node) => {
      const onMouseMove = (event: MouseEvent) => {
        const box = node.getBoundingClientRect();
        const x = event.clientX - box.left - box.width / 2;
        const y = event.clientY - box.top - box.height / 2;
        node.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
      };
      const onMouseLeave = () => {
        node.style.transform = "translate(0px, 0px)";
      };
      node.addEventListener("mousemove", onMouseMove);
      node.addEventListener("mouseleave", onMouseLeave);
      return () => {
        node.removeEventListener("mousemove", onMouseMove);
        node.removeEventListener("mouseleave", onMouseLeave);
      };
    });

    return () => {
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}

function CaseStudyVisual({ type }: { type: "architecture" | "retrieval" }) {
  if (type === "retrieval") {
    return (
      <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/5 bg-surface-container/30 p-8">
        <div className="absolute inset-x-8 top-10 h-px bg-gradient-to-r from-transparent via-purple-300/50 to-transparent" />
        <div className="grid h-full grid-cols-3 items-center gap-5">
          {["Data", "Vector", "Answer"].map((label, index) => (
            <div key={label} className="relative flex min-h-48 flex-col justify-between rounded-xl border border-white/10 bg-black/20 p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/50">0{index + 1}</span>
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, row) => (
                  <span
                    key={row}
                    className={`block h-1.5 rounded-full ${index === 1 && row === 2 ? "bg-purple-300" : "bg-white/15"}`}
                    style={{ width: `${88 - row * 11}%` }}
                  />
                ))}
              </div>
              <strong className="font-mono text-xs uppercase tracking-widest text-on-surface">{label}</strong>
            </div>
          ))}
        </div>
        <div className="absolute bottom-8 left-8 right-8 grid grid-cols-12 gap-1 opacity-60">
          {Array.from({ length: 36 }).map((_, index) => (
            <span key={index} className={`h-2 rounded-sm ${index % 5 === 0 ? "bg-purple-300" : "bg-white/10"}`} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/5 bg-surface-container/30 p-8">
      <div className="absolute inset-8 rounded-full border border-blue-300/10" />
      <div className="absolute inset-16 rounded-full border border-blue-300/10" />
      <div className="grid h-full place-items-center">
        <div className="relative grid h-72 w-72 place-items-center">
          <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />
          <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-blue-300/50 to-transparent" />
          {["Test", "Build", "Plan", "Ship"].map((label, index) => (
            <div
              key={label}
              className="absolute grid h-20 w-20 place-items-center rounded-xl border border-white/10 bg-surface/90 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant"
              style={{
                transform: `translate(${Math.cos((index * Math.PI) / 2) * 105}px, ${Math.sin((index * Math.PI) / 2) * 105}px)`,
              }}
            >
              {label}
            </div>
          ))}
          <div className="relative grid h-28 w-28 place-items-center rounded-full border border-blue-300/30 bg-primary-container shadow-[0_0_60px_rgba(96,165,250,0.18)]">
            <Icon name="hub" className="h-10 w-10 text-blue-300" />
            <span className="absolute -bottom-8 font-mono text-[10px] uppercase tracking-[0.35em] text-primary/50">Architect</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-primary-container text-on-surface">
      <RevealAndMagneticEffects />
      <div className="noise-overlay" />

      <nav className="fixed left-1/2 top-4 z-[100] flex w-[90%] max-w-container-max -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-surface/80 px-5 py-3 shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-xl md:px-8 md:py-4">
        <a href="#" className="font-sans text-2xl font-bold tracking-tight text-on-surface md:text-3xl">
          ADITYA
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.href} className="magnetic-effect font-mono text-sm uppercase tracking-widest text-on-surface-variant transition-colors hover:text-on-surface" href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a className="rounded-full bg-on-surface px-5 py-2 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-105 md:px-6" href="#contact">
          Contact
        </a>
      </nav>

      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-primary-container px-margin-mobile">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,198,197,0.12),transparent_32%),linear-gradient(180deg,transparent,rgba(20,19,19,0.8))]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="relative z-20 text-center">
          <h1 className="mb-4 text-display-mobile font-extrabold uppercase leading-none tracking-tight text-on-surface mix-blend-difference md:text-display">
            ADITYA
          </h1>
          <p className="mb-12 font-mono text-sm uppercase tracking-[0.3em] text-primary opacity-80 md:text-base">
            Product Engineer | Full Stack AI Engineer | Founder Vidorahub
          </p>
          <a className="glass-panel magnetic-effect group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-primary/20 px-10 py-4" href="#work">
            <span className="relative z-10 font-mono text-sm uppercase tracking-widest text-on-surface">Explore Work</span>
            <span className="absolute inset-0 rounded-full border border-primary opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
          </a>
        </div>
        <div className="absolute bottom-12 left-1/2 flex -translate-x-1/2 animate-bounce flex-col items-center gap-2 opacity-30">
          <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
          <Icon name="expand_more" />
        </div>
      </section>

      <section className="reveal mx-auto max-w-container-max px-margin-mobile py-section-gap md:px-section-gap" id="tech">
        <div className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            {/* <span className="mb-4 block font-mono text-xs uppercase tracking-[0.4em] text-primary">Core Ecosystem</span> */}
      <h2 className="text-headline-xl font-bold tracking-tight text-on-surface">Tech used</h2>
          </div>
          <p className="max-w-md font-mono text-sm leading-relaxed text-on-surface-variant">
            A curated selection of specialized tools and frameworks engineered for high-performance AI integration and scalable architecture.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {techStacks.map((stack) => (
            <article key={stack.title} className="glass-panel cyber-border group rounded-xl p-8">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container transition-all group-hover:glow-accent">
                <Icon name={stack.icon} className="text-primary" />
              </div>
              <h3 className="mb-6 text-3xl font-semibold text-on-surface">{stack.title}</h3>
              <ul className="space-y-4 font-mono text-sm text-on-surface-variant">
                {stack.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="reveal mt-[120px]" id="vidorahub">
          <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block font-mono text-xs uppercase tracking-[0.4em] text-primary">Founder Ecosystem</span>
              <h2 className="text-headline-xl font-bold tracking-tight text-on-surface">Vidorahub Products</h2>
            </div>
            <p className="max-w-md font-mono text-sm leading-relaxed text-on-surface-variant">
              A growing product universe built around practical AI, full-stack engineering, and launch-ready digital experiences.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {vidorahubProducts.map((product) => (
              <article key={product.href} className="glass-panel cyber-border flex h-full flex-col rounded-xl p-8">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container">
                  <Icon name="hub" className="text-primary" />
                </div>
                <h3 className="mb-5 text-3xl font-semibold text-on-surface">{product.title}</h3>
                <p className="mb-8 flex-grow font-mono text-sm leading-relaxed text-on-surface-variant">{product.copy}</p>
                <a
                  className="magnetic-effect inline-flex items-center justify-center rounded-full bg-on-surface px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-105"
                  href={product.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Website
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface py-section-gap">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-container via-surface to-primary-container opacity-50" />
        <div className="reveal relative z-10 mx-auto max-w-container-max px-margin-mobile md:px-section-gap">
          <div className="mb-32 text-center">
            <h2 className="mb-8 text-display-mobile font-extrabold tracking-tight text-on-surface md:text-display">AI EXPERTISE</h2>
            <div className="mx-auto h-1 w-24 bg-primary" />
          </div>
          <div className="grid grid-cols-1 items-center gap-24 md:grid-cols-2">
            <div className="space-y-16">
              {expertise.map((item) => (
                <div key={item.title} className="group cursor-default">
                  <span className="mb-4 block font-mono text-xs tracking-widest text-primary opacity-50 transition-opacity group-hover:opacity-100">{item.kicker}</span>
                  <h3 className="mb-4 text-headline-xl font-bold text-on-surface transition-all group-hover:translate-x-2">{item.title}</h3>
                  <p className="font-mono text-sm leading-relaxed text-on-surface-variant">{item.copy}</p>
                </div>
              ))}
            </div>
            <div className="relative hidden aspect-square md:block">
              <div className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border border-primary/10" />
              <div className="absolute inset-4 animate-[spin_15s_linear_infinite_reverse] rounded-full border border-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-panel flex h-64 w-64 items-center justify-center rounded-full border-primary/20 shadow-[0_0_100px_rgba(201,198,197,0.05)]">
                  <Icon name="hub" className="h-16 w-16 animate-pulse text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="mx-auto max-w-container-max bg-primary-container/30 px-margin-mobile py-section-gap md:px-section-gap" id="work">
        <div className="reveal mb-32">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.5em] text-primary">Portfolio</span>
          <h2 className="text-display-mobile font-extrabold tracking-tight text-on-surface md:text-display">FEATURED CASE STUDIES</h2>
        </div>
        <div className="space-y-[120px]">
          {caseStudies.map((study, index) => (
            <article key={study.title} className="reveal grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
              <div className={`space-y-10 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div>
                  <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-primary/60">{study.number}</span>
                  <h3 className="text-headline-xl font-bold leading-tight text-on-surface">{study.title}</h3>
                </div>
                <div className="space-y-6">
                  <div className={`glass-panel rounded-r-lg border-l-4 p-6 ${study.accent === "blue" ? "border-l-blue-500/50 electric-glow-blue" : "border-l-purple-500/50 electric-glow-purple"}`}>
                    <p className="mb-2 font-mono text-xs uppercase text-primary">The Challenge</p>
                    <p className="font-mono text-sm text-on-surface-variant">{study.challenge}</p>
                  </div>
                  <p className="font-mono text-base leading-relaxed text-on-surface-variant">{study.copy}</p>
                  <div className="grid grid-cols-2 gap-6 pt-4">
                    {study.stats.map((stat, statIndex) => (
                      <div key={stat.label} className="glass-panel rounded-xl p-4">
                        <span className={`mb-1 block text-display-mobile font-extrabold ${statIndex === 0 && study.accent === "blue" ? "text-blue-400" : statIndex === 0 ? "text-purple-400" : "text-on-surface"}`}>
                          {stat.value}
                        </span>
                        <span className="font-mono text-xs uppercase text-on-surface-variant">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                  <a className="magnetic-effect rounded-full bg-on-surface px-8 py-4 text-center font-mono text-sm font-bold uppercase tracking-widest text-surface transition-all hover:scale-105" href="#contact">
                    View Case Study
                  </a>
                  <a className="glass-panel magnetic-effect flex items-center justify-center gap-2 rounded-full px-8 py-4 font-mono text-sm font-bold uppercase tracking-widest text-on-surface transition-all hover:border-primary/50" href="#">
                    <Icon name="code" className="h-5 w-5" /> GitHub
                  </a>
                </div>
              </div>
              <div className={`glass-panel rounded-3xl border-primary/10 p-6 ${study.accent === "blue" ? "electric-glow-blue" : "electric-glow-purple"}`}>
                <CaseStudyVisual type={study.visual as "architecture" | "retrieval"} />
              </div>
            </article>
          ))}
        </div>
      </section> */}

      <section className="mx-auto max-w-container-max bg-surface-dim/40 px-margin-mobile py-section-gap md:px-section-gap" id="services">
        <div className="reveal mb-24 text-center">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.5em] text-primary">Engagement Models</span>
          <h2 className="text-display-mobile font-extrabold tracking-tight text-on-surface md:text-display">PREMIUM SERVICES</h2>
        </div>
        <div className="reveal grid grid-cols-1 gap-gutter md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className={`glass-panel cyber-border flex h-full flex-col rounded-3xl p-10 ${service.accent === "blue" ? "electric-glow-blue" : service.accent === "purple" ? "electric-glow-purple border-primary/20" : ""}`}>
              <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container transition-transform group-hover:scale-110">
                <Icon name={service.icon} className={`h-10 w-10 ${service.accent === "blue" ? "text-blue-400" : service.accent === "purple" ? "text-purple-400" : "text-primary"}`} />
              </div>
              <h3 className="mb-6 text-3xl font-semibold text-on-surface">{service.title}</h3>
              <p className="mb-8 flex-grow font-mono text-sm text-on-surface-variant">{service.copy}</p>
              <div className="mb-10 space-y-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-on-surface/80">
                    <Icon name="check_circle" className={`h-4 w-4 ${service.accent === "blue" ? "text-blue-400/60" : service.accent === "purple" ? "text-purple-400/60" : "text-primary/60"}`} />
                    <span className="font-mono text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <a className={`magnetic-effect w-full rounded-xl py-4 text-center font-mono text-sm font-bold uppercase tracking-widest transition-all ${service.featured ? "bg-on-surface text-surface hover:scale-105" : "glass-panel text-on-surface hover:bg-on-surface hover:text-surface"}`} href="#contact">
                Contact
              </a>
            </article>
          ))}
        </div>

        <div className="reveal mt-[120px]" id="contact">
          <div className="glass-panel flex flex-col items-start justify-between gap-8 rounded-3xl p-8 md:flex-row md:items-center md:p-12">
            <div>
              <span className="mb-4 block font-mono text-xs uppercase tracking-[0.5em] text-primary">Contact</span>
              <h3 className="mb-4 text-headline-xl font-bold leading-tight text-on-surface">Let&apos;s build the AI product people remember.</h3>
              <p className="max-w-2xl font-mono text-sm leading-relaxed text-on-surface-variant">
                Reach out for AI products, agentic workflows, RAG systems, or technical consulting.
              </p>
            </div>
            <a className="magnetic-effect rounded-full bg-on-surface px-8 py-4 text-center font-mono text-sm font-bold uppercase tracking-widest text-surface transition-all hover:scale-105" href="mailto:hello@example.com">
              Email
            </a>
          </div>
        </div>
      </section>

      <section className="reveal mx-auto max-w-container-max px-margin-mobile py-section-gap md:px-section-gap" id="timeline">
        <div className="mb-24 text-center">
          <h2 className="text-headline-xl font-bold uppercase tracking-tight text-on-surface">Timeline</h2>
          <p className="mt-4 font-mono text-sm text-on-surface-variant">The evolution of a founder-engineer.</p>
        </div>
        <div className="relative mx-auto max-w-3xl py-12">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-outline-variant to-transparent md:left-1/2 md:-translate-x-1/2" />
          {timeline.map((item, index) => (
            <div key={item.title} className={`${index === timeline.length - 1 ? "" : "mb-32"} group relative`}>
              <div className="absolute left-4 top-0 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-primary-container transition-transform group-hover:scale-150 md:left-1/2" />
              <div className="md:grid md:grid-cols-2 md:gap-24">
                <div className={`${index % 2 === 0 ? "hidden text-right md:block" : "pl-8 text-left md:order-2 md:block md:pl-0"}`}>
                  <span className="font-mono text-xs uppercase text-primary">{item.year}</span>
                </div>
                <div className={`${index % 2 === 0 ? "pl-8 md:pl-0" : "pl-8 md:order-1 md:pl-0 md:text-right"}`}>
                  <span className="mb-2 block font-mono text-xs uppercase text-primary md:hidden">{item.year}</span>
                  <h4 className="mb-2 text-3xl font-semibold text-on-surface">{item.title}</h4>
                  <p className="font-mono text-sm text-on-surface-variant">{item.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-outline-variant/20 bg-surface-container-lowest">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter px-margin-mobile py-section-gap md:grid-cols-12 md:px-section-gap">
          <div className="md:col-span-6">
            <h2 className="mb-8 text-headline-xl font-extrabold text-on-surface">ADITYA</h2>
            <p className="mb-12 max-w-sm font-mono text-base leading-relaxed text-on-surface-variant">
              Engineer by training. Founder of Vidorahub by nature. Full-stack AI by obsession. Available for high-stakes technical collaborations.
            </p>
            <p className="font-mono text-sm uppercase tracking-widest text-primary/60">(c) 2024 ADITYA. ENGINEERED FOR PRECISION.</p>
          </div>
          {[
            ["Navigation", navItems],
            [
              "Connect",
              [
                { label: "Github", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Twitter", href: "#" },
                { label: "Email", href: "mailto:hello@example.com" },
              ],
            ],
          ].map(([title, links]) => (
            <div key={title as string} className="md:col-span-3">
              <h5 className="mb-8 font-mono text-xs uppercase tracking-widest text-primary">{title as string}</h5>
              <ul className="space-y-4">
                {(links as typeof navItems).map((link) => (
                  <li key={link.label}>
                    <a className="font-mono text-sm text-on-surface-variant transition-all hover:text-primary" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </main>
  );
}
