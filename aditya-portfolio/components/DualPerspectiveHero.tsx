"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { CONTACT_INFO, PRODUCTS, SERVICES } from "@/data/portfolio";

type Perspective = "founder" | "services";

export function DualPerspectiveHero() {
  const [perspective, setPerspective] = useState<Perspective>("founder");
  const isFounder = perspective === "founder";

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-primary-container px-margin-mobile pb-20 pt-32 md:px-10 md:pt-36">
      {/* Ambient orbital & grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        className={`pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-700 ${
          isFounder ? "bg-cyan-500/15" : "bg-purple-500/15"
        }`}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary-container to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-container-max grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          {/* Interactive Perspective Switcher */}
          <div className="mb-8 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#121214]/90 p-1.5 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setPerspective("founder")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-all ${
                isFounder
                  ? "bg-cyan-300 font-bold text-[#050505] shadow-[0_0_24px_rgba(103,232,249,0.35)]"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon name="orbit" className="h-3.5 w-3.5" />
              <span>Founder · Vidorahub &amp; Orbit</span>
            </button>
            <button
              type="button"
              onClick={() => setPerspective("services")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-all ${
                !isFounder
                  ? "bg-purple-300 font-bold text-[#050505] shadow-[0_0_24px_rgba(216,180,254,0.35)]"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon name="sparkles" className="h-3.5 w-3.5" />
              <span>Service Studio · Web &amp; AI</span>
            </button>
          </div>

          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary/80">
            {isFounder
              ? "ADITYA // FOUNDER OF VIDORAHUB & ORBIT.VIDORAHUB.COM"
              : "VIDORAHUB STUDIO // FULL-STACK WEB & AI SERVICE COMPANY"}
          </p>

          <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-on-surface sm:text-5xl md:text-6xl">
            {isFounder ? (
              <>
                Building AI-First Products like{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">
                  Vidorahub &amp; Orbit
                </span>
              </>
            ) : (
              <>
                Engineering High-Impact{" "}
                <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-emerald-300 bg-clip-text text-transparent">
                  Web Platforms &amp; AI Systems
                </span>
              </>
            )}
          </h1>

          <p className="mb-8 max-w-2xl font-mono text-sm leading-relaxed text-on-surface-variant md:text-base">
            {isFounder
              ? "I am Aditya — product engineer, founder of Vidorahub, and creator of Orbit (orbit.vidorahub.com). We design and ship fast, intelligent software ecosystems built for real-world execution."
              : "Alongside our in-house products, we operate as a specialized service-based technology company delivering custom web development, AI integration, SaaS MVPs, and scalable cloud architecture for ambitious businesses."}
          </p>

          {/* Primary Actions */}
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="magnetic-effect inline-flex items-center gap-2.5 rounded-full bg-on-surface px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-105"
            >
              <Icon name="orbit" className="h-4 w-4" />
              <span>Our Products</span>
              <Icon name="arrow_right" className="h-4 w-4" />
            </Link>

            <Link
              href="/#services"
              className="glass-panel magnetic-effect inline-flex items-center gap-2.5 rounded-full border border-white/15 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-on-surface"
            >
              <Icon name="terminal" className="h-4 w-4 text-purple-300" />
              <span>Explore Services</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-200 transition-colors hover:bg-cyan-300/20"
            >
              <span>Let&apos;s Talk</span>
              <Icon name="arrow_up_right" className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Live Ecosystem / Contact Micro Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-on-surface-variant">
            <a
              href="https://orbit.vidorahub.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
              <span>orbit.vidorahub.com</span>
            </a>
            <a
              href="https://www.vidorahub.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
            >
              <span className="h-2 w-2 rounded-full bg-indigo-300" />
              <span>vidorahub.com</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-on-surface"
            >
              <Icon name="phone" className="h-3.5 w-3.5 text-emerald-300" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-on-surface"
            >
              <Icon name="mail" className="h-3.5 w-3.5 text-purple-300" />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Dual-Perspective Command Console */}
        <div className="lg:col-span-5">
          <div
            className={`glass-panel relative overflow-hidden rounded-3xl border p-6 md:p-7 ${
              isFounder
                ? "border-cyan-400/25 shadow-[0_0_60px_-15px_rgba(34,211,238,0.22)]"
                : "border-purple-400/25 shadow-[0_0_60px_-15px_rgba(192,132,252,0.22)]"
            }`}
          >
            {/* Top Bar */}
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 font-mono text-[11px] uppercase tracking-widest text-primary/70">
                  {isFounder ? "ecosystem.status // live" : "studio.capabilities // ready"}
                </span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  isFounder
                    ? "bg-cyan-400/15 text-cyan-300"
                    : "bg-purple-400/15 text-purple-300"
                }`}
              >
                {isFounder ? "Founder View" : "Agency View"}
              </span>
            </div>

            {isFounder ? (
              <div className="space-y-3.5">
                {PRODUCTS.slice(0, 3).map((product, index) => (
                  <a
                    key={product.id}
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/35 p-4 transition-all hover:border-cyan-300/40 hover:bg-white/[0.04]"
                  >
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300/80">
                          0{index + 1} // {product.status}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-on-surface group-hover:text-cyan-200">
                        {product.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-on-surface-variant">
                        {product.displayUrl}
                      </p>
                    </div>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-on-surface-variant transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300">
                      <Icon name="arrow_up_right" className="h-4 w-4" />
                    </span>
                  </a>
                ))}

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-3">
                  <span className="font-mono text-xs text-cyan-200">
                    Want detailed product breakdowns?
                  </span>
                  <Link
                    href="/products"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300 underline-offset-4 hover:underline"
                  >
                    View All →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                {SERVICES.slice(0, 3).map((service) => (
                  <Link
                    key={service.id}
                    href="/contact"
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/35 p-4 transition-all hover:border-purple-300/40 hover:bg-white/[0.04]"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-purple-300/80">
                        {service.tag} · {service.turnaround}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-on-surface group-hover:text-purple-200">
                        {service.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-on-surface-variant line-clamp-1">
                        {service.deliverables[0]}
                      </p>
                    </div>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-on-surface-variant transition-transform group-hover:translate-x-0.5 group-hover:text-purple-300">
                      <Icon name="arrow_right" className="h-4 w-4" />
                    </span>
                  </Link>
                ))}

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-purple-300/20 bg-purple-300/[0.06] px-4 py-3">
                  <span className="font-mono text-xs text-purple-200">
                    Need a website or AI integration?
                  </span>
                  <Link
                    href="/contact"
                    className="font-mono text-xs font-bold uppercase tracking-wider text-purple-300 underline-offset-4 hover:underline"
                  >
                    Get Quote →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
