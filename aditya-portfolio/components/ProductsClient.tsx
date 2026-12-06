"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icons";
import { CONTACT_INFO, PRODUCTS, type ProductItem } from "@/data/portfolio";

const CATEGORIES = ["All", "SaaS & Workspace", "Flagship Ecosystem", "Studio & Services", "Company"] as const;

function ProductBlueprintVisual({ product }: { product: ProductItem }) {
  const accentStyles = {
    cyan: {
      border: "border-cyan-400/25",
      glow: "shadow-[0_0_50px_-15px_rgba(34,211,238,0.28)]",
      dot: "bg-cyan-300",
      text: "text-cyan-300",
      ring: "border-cyan-300/20",
    },
    indigo: {
      border: "border-indigo-400/25",
      glow: "shadow-[0_0_50px_-15px_rgba(129,140,248,0.28)]",
      dot: "bg-indigo-300",
      text: "text-indigo-300",
      ring: "border-indigo-300/20",
    },
    emerald: {
      border: "border-emerald-400/25",
      glow: "shadow-[0_0_50px_-15px_rgba(52,211,153,0.28)]",
      dot: "bg-emerald-300",
      text: "text-emerald-300",
      ring: "border-emerald-300/20",
    },
    silver: {
      border: "border-white/15",
      glow: "shadow-[0_0_50px_-15px_rgba(255,255,255,0.12)]",
      dot: "bg-primary",
      text: "text-primary",
      ring: "border-white/10",
    },
  }[product.accent];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-[#0b0b0d] p-6 ${accentStyles.border} ${accentStyles.glow}`}
    >
      <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/70">
          BLUEPRINT // {product.displayUrl}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
          <span className={`h-1.5 w-1.5 rounded-full ${accentStyles.dot}`} />
          {product.status}
        </span>
      </div>

      {/* Visual Nodes */}
      <div className="relative my-4 grid grid-cols-2 gap-3">
        {product.capabilities.map((cap, idx) => (
          <div
            key={cap.title}
            className={`rounded-xl border bg-white/[0.02] p-3.5 ${accentStyles.ring}`}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span className={`font-mono text-[10px] ${accentStyles.text}`}>0{idx + 1}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${accentStyles.dot} opacity-75`} />
            </div>
            <p className="text-xs font-semibold text-on-surface">{cap.title}</p>
          </div>
        ))}
      </div>

      {/* Metrics Footer */}
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
        {product.metrics.map((metric) => (
          <div key={metric.label} className="rounded-lg bg-white/[0.03] px-3 py-2">
            <p className={`font-mono text-xs font-bold ${accentStyles.text}`}>{metric.value}</p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductsClient() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.displayUrl.toLowerCase().includes(q) ||
        product.techStack.some((tech) => tech.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-container-max px-margin-mobile pb-28 pt-36 md:px-10 md:pt-44">
      {/* Page Hero */}
      <section className="mb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-200">
          <Icon name="orbit" className="h-3.5 w-3.5" />
          <span>Our Products · Vidorahub Ecosystem</span>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl md:text-6xl">
              Products Built to{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">
                Ship, Scale &amp; Empower
              </span>
            </h1>
            <p className="font-mono text-sm leading-relaxed text-on-surface-variant md:text-base">
              From <strong className="text-on-surface">Orbit (orbit.vidorahub.com)</strong> to the broader{" "}
              <strong className="text-on-surface">Vidorahub</strong> platform and{" "}
              <strong className="text-on-surface">Vidorahub Studio</strong>, explore every product we are building — including architecture, core capabilities, and live production links.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://orbit.vidorahub.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[#050505] transition-transform hover:scale-105"
            >
              <span>Launch Orbit</span>
              <Icon name="arrow_up_right" className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="glass-panel inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-on-surface"
            >
              <span>Request Custom Build</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mb-14 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#101012]/90 p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all ${
                  active
                    ? "bg-on-surface font-bold text-surface"
                    : "border border-white/10 bg-white/[0.03] text-on-surface-variant hover:border-white/25 hover:text-on-surface"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or tech..."
            aria-label="Search products or technology"
            className="w-full rounded-full border border-white/10 bg-black/50 px-4 py-2.5 font-mono text-xs text-on-surface placeholder:text-on-surface-variant/50 focus:border-cyan-300/50 focus:outline-none"
          />
        </div>
      </section>

      {/* Detailed Products List */}
      <section className="space-y-12">
        {filteredProducts.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="mb-4 font-mono text-sm text-on-surface-variant">
              No products matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="rounded-full bg-on-surface px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-surface"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredProducts.map((product, index) => (
            <article
              key={product.id}
              id={product.slug}
              className="glass-panel rounded-3xl border border-white/10 p-6 md:p-10"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Left Details */}
                <div className="lg:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
                      0{index + 1} // {product.badge}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                      {product.category}
                    </span>
                  </div>

                  <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-on-surface md:text-4xl">
                    {product.name}
                  </h2>

                  <p className="mb-5 font-mono text-sm font-medium text-cyan-200/90">
                    {product.tagline}
                  </p>

                  <p className="mb-6 font-mono text-sm leading-relaxed text-on-surface-variant">
                    {product.summary}
                  </p>

                  {/* Problem Solved + Architecture */}
                  <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/70">
                        Why We Built It
                      </p>
                      <p className="font-mono text-xs leading-relaxed text-on-surface-variant">
                        {product.problemSolved}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/70">
                        Engineering Architecture
                      </p>
                      <p className="font-mono text-xs leading-relaxed text-on-surface-variant">
                        {product.architectureNote}
                      </p>
                    </div>
                  </div>

                  {/* Capabilities Detail */}
                  <div className="mb-8">
                    <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">
                      Key Capabilities &amp; Features
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {product.capabilities.map((cap) => (
                        <div
                          key={cap.title}
                          className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                        >
                          <div className="mb-1.5 flex items-center gap-2">
                            <Icon name="check_circle" className="h-4 w-4 text-cyan-300" />
                            <h4 className="text-sm font-semibold text-on-surface">{cap.title}</h4>
                          </div>
                          <p className="font-mono text-xs leading-relaxed text-on-surface-variant">
                            {cap.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Ideal For */}
                  <div className="flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                      {product.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-3">
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noreferrer"
                        className="magnetic-effect inline-flex items-center gap-2 rounded-full bg-on-surface px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-105"
                      >
                        <span>Visit {product.displayUrl}</span>
                        <Icon name="arrow_up_right" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Blueprint & Target Audience */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  <ProductBlueprintVisual product={product} />

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-primary/70">
                      Built For
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.idealFor.map((audience) => (
                        <span
                          key={audience}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-on-surface"
                        >
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Dual Perspective CTA Banner */}
      <section className="mt-20 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-[#121215] to-purple-500/10 p-8 md:p-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
              Need a Custom Product Like These?
            </span>
            <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-on-surface md:text-4xl">
              We also build custom Web Apps, AI Integrations &amp; SaaS platforms for clients.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-on-surface-variant">
              Partner directly with Aditya &amp; Vidorahub Studio. Call{" "}
              <a href={CONTACT_INFO.phoneHref} className="text-on-surface underline underline-offset-4">
                {CONTACT_INFO.phone}
              </a>{" "}
              or email{" "}
              <a href={CONTACT_INFO.emailHref} className="text-on-surface underline underline-offset-4">
                {CONTACT_INFO.email}
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="magnetic-effect shrink-0 rounded-full bg-on-surface px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-105"
          >
            Go to Contact Page →
          </Link>
        </div>
      </section>
    </div>
  );
}
