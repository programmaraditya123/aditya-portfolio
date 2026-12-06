import Link from "next/link";
import { DualPerspectiveHero } from "@/components/DualPerspectiveHero";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { RevealObserver } from "@/components/RevealObserver";
import {
  AI_EXPERTISE,
  CASE_ARCHITECTURE,
  CONTACT_INFO,
  PROCESS_STEPS,
  PRODUCTS,
  SERVICES,
  TECH_STACKS,
  TIMELINE,
} from "@/data/portfolio";

function CaseStudyVisual({ type }: { type: "architecture" | "retrieval" }) {
  if (type === "retrieval") {
    return (
      <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/5 bg-surface-container/30 p-7">
        <div className="absolute inset-x-7 top-9 h-px bg-gradient-to-r from-transparent via-purple-300/50 to-transparent" />
        <div className="grid h-full grid-cols-3 items-center gap-4">
          {["Ingest", "Vector", "Answer"].map((label, index) => (
            <div
              key={label}
              className="relative flex min-h-44 flex-col justify-between rounded-xl border border-white/10 bg-black/30 p-4"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/60">
                0{index + 1}
              </span>
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, row) => (
                  <span
                    key={row}
                    className={`block h-1.5 rounded-full ${
                      index === 1 && row === 2 ? "bg-purple-300" : "bg-white/15"
                    }`}
                    style={{ width: `${88 - row * 11}%` }}
                  />
                ))}
              </div>
              <strong className="font-mono text-xs uppercase tracking-widest text-on-surface">
                {label}
              </strong>
            </div>
          ))}
        </div>
        <div className="absolute bottom-7 left-7 right-7 grid grid-cols-12 gap-1 opacity-60">
          {Array.from({ length: 36 }).map((_, index) => (
            <span
              key={index}
              className={`h-1.5 rounded-sm ${index % 5 === 0 ? "bg-purple-300" : "bg-white/10"}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/5 bg-surface-container/30 p-7">
      <div className="absolute inset-8 rounded-full border border-cyan-300/10" />
      <div className="absolute inset-16 rounded-full border border-cyan-300/15" />
      <div className="grid h-full place-items-center">
        <div className="relative grid h-64 w-64 place-items-center">
          <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
          <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-cyan-300/50 to-transparent" />
          {["Plan", "Automate", "Sync", "Ship"].map((label, index) => (
            <div
              key={label}
              className="absolute grid h-16 w-16 place-items-center rounded-xl border border-white/10 bg-surface/95 font-mono text-[10px] uppercase tracking-wider text-on-surface-variant"
              style={{
                transform: `translate(${Math.cos((index * Math.PI) / 2) * 94}px, ${
                  Math.sin((index * Math.PI) / 2) * 94
                }px)`,
              }}
            >
              {label}
            </div>
          ))}
          <div className="relative grid h-24 w-24 place-items-center rounded-full border border-cyan-300/35 bg-primary-container shadow-[0_0_55px_rgba(34,211,238,0.2)]">
            <Icon name="orbit" className="h-9 w-9 text-cyan-300" />
            <span className="absolute -bottom-7 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200/80">
              Orbit
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-primary-container text-on-surface">
      <RevealObserver />
      <div className="noise-overlay" />
      <Navbar />

      {/* Dual-Perspective Interactive Hero */}
      <DualPerspectiveHero />

      {/* Dual Identity Strip */}
      <section className="border-y border-white/10 bg-[#0b0b0d]">
        <div className="mx-auto grid max-w-container-max grid-cols-1 divide-y divide-white/10 px-margin-mobile md:grid-cols-2 md:divide-x md:divide-y-0 md:px-10">
          <div className="flex items-start gap-4 py-8 md:pr-10">
            <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <Icon name="orbit" className="h-5 w-5" />
            </span>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">
                Perspective 01 // Founder &amp; Product Builder
              </span>
              <h2 className="mt-1 text-xl font-bold text-on-surface">
                Vidorahub &amp; orbit.vidorahub.com
              </h2>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-on-surface-variant">
                Building original AI-first software products, connected digital workspaces, and modern web ecosystems.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 py-8 md:pl-10">
            <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-purple-400/25 bg-purple-400/10 text-purple-300">
              <Icon name="rocket" className="h-5 w-5" />
            </span>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-purple-300">
                Perspective 02 // Service-Based Company
              </span>
              <h2 className="mt-1 text-xl font-bold text-on-surface">
                Web Development, AI Integration &amp; SaaS
              </h2>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-on-surface-variant">
                Partnering with startups &amp; enterprises to build high-converting websites, custom AI agents, and full-stack software.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Preview (Founder Ecosystem) */}
      <section className="reveal mx-auto max-w-container-max px-margin-mobile py-24 md:px-10 md:py-28" id="vidorahub">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">
              Founder Ecosystem // Our Products
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-on-surface md:text-5xl">
              Vidorahub &amp; Orbit Suite
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-md font-mono text-sm leading-relaxed text-on-surface-variant md:text-right">
              Products engineered in-house — from <strong className="text-on-surface">orbit.vidorahub.com</strong> to <strong className="text-on-surface">vidorahub.com</strong>.
            </p>
            <Link
              href="/products"
              className="magnetic-effect inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-200 transition-colors hover:bg-cyan-300/20"
            >
              <span>View Full Product Specs</span>
              <Icon name="arrow_right" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className={`glass-panel cyber-border flex h-full flex-col justify-between rounded-3xl border p-8 ${
                product.id === "orbit" ? "border-cyan-400/30" : "border-white/10"
              }`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    {product.badge}
                  </span>
                  <span className="font-mono text-xs text-primary/70">{product.displayUrl}</span>
                </div>

                <h3 className="mb-3 text-2xl font-bold text-on-surface md:text-3xl">
                  {product.name}
                </h3>
                <p className="mb-6 font-mono text-sm leading-relaxed text-on-surface-variant">
                  {product.summary}
                </p>

                <div className="mb-7 flex flex-wrap gap-2">
                  {product.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-black/35 px-3 py-1 font-mono text-[11px] text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-on-surface px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-surface transition-transform hover:scale-105"
                >
                  <span>Visit Live</span>
                  <Icon name="arrow_up_right" className="h-3.5 w-3.5" />
                </a>
                <Link
                  href={`/products#${product.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-on-surface transition-colors hover:border-cyan-300/40"
                >
                  <span>Product Details</span>
                  <Icon name="arrow_right" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Service-Based Company Offerings */}
      <section className="border-t border-white/10 bg-surface-dim/40 py-24 md:py-28" id="services">
        <div className="mx-auto max-w-container-max px-margin-mobile md:px-10">
          <div className="reveal mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-purple-300">
                Service-Based Company // What We Deliver
              </span>
              <h2 className="text-4xl font-extrabold tracking-tight text-on-surface md:text-5xl">
                Web, AI &amp; Engineering Services
              </h2>
            </div>
            <p className="max-w-md font-mono text-sm leading-relaxed text-on-surface-variant">
              Beyond our own products, we help startups, agencies, and businesses design, build, and automate high-performing digital systems.
            </p>
          </div>

          <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className={`glass-panel cyber-border flex h-full flex-col rounded-3xl p-8 ${
                  service.featured
                    ? "border-purple-400/35 electric-glow-purple"
                    : "border-white/10"
                }`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-surface-container">
                    <Icon
                      name={service.icon}
                      className={`h-6 w-6 ${
                        service.accent === "cyan"
                          ? "text-cyan-300"
                          : service.accent === "purple"
                            ? "text-purple-300"
                            : service.accent === "emerald"
                              ? "text-emerald-300"
                              : "text-primary"
                      }`}
                    />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary/75">
                    {service.turnaround}
                  </span>
                </div>

                <span className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/60">
                  {service.tag}
                </span>
                <h3 className="mb-3 text-2xl font-bold text-on-surface">{service.title}</h3>
                <p className="mb-6 flex-grow font-mono text-xs leading-relaxed text-on-surface-variant">
                  {service.summary}
                </p>

                <div className="mb-7 space-y-2.5 border-t border-white/10 pt-5">
                  {service.deliverables.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-on-surface/85">
                      <Icon name="check_circle" className="mt-0.5 h-4 w-4 shrink-0 text-purple-300/75" />
                      <span className="font-mono text-xs">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className={`magnetic-effect w-full rounded-full py-3 text-center font-mono text-xs font-bold uppercase tracking-widest transition-all ${
                    service.featured
                      ? "bg-on-surface text-surface hover:scale-[1.02]"
                      : "border border-white/15 bg-white/[0.04] text-on-surface hover:bg-on-surface hover:text-surface"
                  }`}
                >
                  Book This Service
                </Link>
              </article>
            ))}
          </div>

          {/* 4-Step Delivery Process */}
          <div className="reveal mt-16 grid grid-cols-1 gap-4 rounded-3xl border border-white/10 bg-[#0c0c0e] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                <span className="font-mono text-xs font-bold tracking-widest text-cyan-300">
                  STEP {step.step}
                </span>
                <h4 className="mt-2 text-lg font-bold text-on-surface">{step.title}</h4>
                <p className="mt-2 font-mono text-xs leading-relaxed text-on-surface-variant">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Showcase (Both Perspectives) */}
      <section className="mx-auto max-w-container-max px-margin-mobile py-24 md:px-10 md:py-28" id="work">
        <div className="reveal mb-16">
          <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-primary">
            Engineering Blueprints
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface md:text-5xl">
            Product &amp; Client Architecture
          </h2>
        </div>

        <div className="space-y-20">
          {CASE_ARCHITECTURE.map((study, index) => (
            <article
              key={study.id}
              className="reveal grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
            >
              <div className={`space-y-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div>
                  <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-cyan-300/80">
                    {study.number} · {study.perspective}
                  </span>
                  <h3 className="text-3xl font-bold leading-tight text-on-surface md:text-4xl">
                    {study.title}
                  </h3>
                </div>

                <div
                  className={`glass-panel rounded-r-xl border-l-4 p-5 ${
                    study.accent === "cyan"
                      ? "border-l-cyan-400/70"
                      : "border-l-purple-400/70"
                  }`}
                >
                  <p className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                    Problem Solved
                  </p>
                  <p className="font-mono text-xs leading-relaxed text-on-surface-variant">
                    {study.challenge}
                  </p>
                </div>

                <p className="font-mono text-sm leading-relaxed text-on-surface-variant">
                  {study.copy}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {study.stats.map((stat) => (
                    <div key={stat.label} className="glass-panel rounded-2xl p-4">
                      <span
                        className={`mb-1 block text-2xl font-extrabold ${
                          study.accent === "cyan" ? "text-cyan-300" : "text-purple-300"
                        }`}
                      >
                        {stat.value}
                      </span>
                      <span className="font-mono text-[11px] uppercase text-on-surface-variant">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`glass-panel rounded-3xl border border-white/10 p-5 ${
                  study.accent === "cyan" ? "electric-glow-blue" : "electric-glow-purple"
                }`}
              >
                <CaseStudyVisual type={study.visual} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AI Expertise & Tech Stack */}
      <section className="relative overflow-hidden border-t border-white/10 bg-surface py-24 md:py-28" id="expertise">
        <div className="mx-auto max-w-container-max px-margin-mobile md:px-10">
          <div className="reveal mb-20 grid grid-cols-1 items-center gap-16 md:grid-cols-2">
            <div>
              <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">
                Core Technical Edge
              </span>
              <h2 className="mb-10 text-4xl font-extrabold tracking-tight text-on-surface md:text-5xl">
                AI &amp; Full-Stack Mastery
              </h2>
              <div className="space-y-10">
                {AI_EXPERTISE.map((item) => (
                  <div key={item.title} className="group cursor-default">
                    <span className="mb-2 block font-mono text-xs tracking-widest text-primary/60 transition-colors group-hover:text-cyan-300">
                      {item.kicker}
                    </span>
                    <h3 className="mb-2 text-2xl font-bold text-on-surface transition-transform group-hover:translate-x-1">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs leading-relaxed text-on-surface-variant md:text-sm">
                      {item.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto hidden aspect-square w-full max-w-md md:block">
              <div className="absolute inset-0 animate-[spin_22s_linear_infinite] rounded-full border border-cyan-300/15" />
              <div className="absolute inset-6 animate-[spin_16s_linear_infinite_reverse] rounded-full border border-purple-300/15" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-panel flex h-56 w-56 flex-col items-center justify-center rounded-full border border-cyan-300/25 shadow-[0_0_90px_rgba(34,211,238,0.12)]">
                  <Icon name="orbit" className="mb-3 h-14 w-14 text-cyan-300" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary/80">
                    Vidorahub Core
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal grid grid-cols-1 gap-6 md:grid-cols-3" id="tech">
            {TECH_STACKS.map((stack) => (
              <article key={stack.title} className="glass-panel cyber-border group rounded-2xl p-7">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container">
                  <Icon name={stack.icon} className="text-cyan-300" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-on-surface">{stack.title}</h3>
                <ul className="space-y-3 font-mono text-xs text-on-surface-variant">
                  {stack.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="reveal mx-auto max-w-container-max px-margin-mobile py-24 md:px-10 md:py-28" id="timeline">
        <div className="mb-16 text-center">
          <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-primary/70">
            Journey
          </span>
          <h2 className="text-4xl font-extrabold uppercase tracking-tight text-on-surface md:text-5xl">
            Founder Timeline
          </h2>
          <p className="mt-3 font-mono text-sm text-on-surface-variant">
            From computer science foundations to building Vidorahub, Orbit &amp; client platforms.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl py-8">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-outline-variant to-transparent md:left-1/2 md:-translate-x-1/2" />
          {TIMELINE.map((item, index) => (
            <div key={item.title} className={`${index === TIMELINE.length - 1 ? "" : "mb-20"} group relative`}>
              <div className="absolute left-4 top-1 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 ring-4 ring-primary-container transition-transform group-hover:scale-150 md:left-1/2" />
              <div className="md:grid md:grid-cols-2 md:gap-16">
                <div className={`${index % 2 === 0 ? "hidden text-right md:block" : "pl-8 text-left md:order-2 md:block md:pl-0"}`}>
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                    {item.year}
                  </span>
                </div>
                <div className={`${index % 2 === 0 ? "pl-8 md:pl-0" : "pl-8 md:order-1 md:pl-0 md:text-right"}`}>
                  <span className="mb-2 block font-mono text-xs uppercase text-cyan-300 md:hidden">
                    {item.year}
                  </span>
                  <h3 className="mb-2 text-2xl font-bold text-on-surface">{item.title}</h3>
                  <p className="font-mono text-xs leading-relaxed text-on-surface-variant md:text-sm">
                    {item.copy}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="mx-auto max-w-container-max px-margin-mobile pb-24 md:px-10" id="contact">
        <div className="reveal glass-panel flex flex-col justify-between gap-8 rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-[#121215] to-purple-500/10 p-8 md:flex-row md:items-center md:p-12">
          <div>
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.35em] text-cyan-300">
              Start a Conversation
            </span>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight text-on-surface md:text-4xl">
              Need a Website, AI Integration, or want to explore Vidorahub &amp; Orbit?
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-on-surface-variant">
              <a href={CONTACT_INFO.phoneHref} className="inline-flex items-center gap-2 text-on-surface hover:text-cyan-300">
                <Icon name="phone" className="h-4 w-4 text-cyan-300" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a href={CONTACT_INFO.emailHref} className="inline-flex items-center gap-2 text-on-surface hover:text-purple-300">
                <Icon name="mail" className="h-4 w-4 text-purple-300" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact"
              className="magnetic-effect rounded-full bg-on-surface px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-105"
            >
              Open Contact Page →
            </Link>
            <Link
              href="/products"
              className="glass-panel rounded-full border border-white/15 px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest text-on-surface"
            >
              Our Products
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
