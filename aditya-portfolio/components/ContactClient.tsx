"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Icon } from "@/components/Icons";
import { CONTACT_INFO } from "@/data/portfolio";

type InquiryMode = "services" | "products";

const SERVICE_OPTIONS = [
  "Web Development",
  "AI Integration",
  "Full-Stack SaaS / MVP",
  "RAG & Custom Agents",
  "UI/UX & Frontend",
  "APIs & Cloud Backend",
  "Technical Consulting",
];

const PRODUCT_OPTIONS = [
  "Orbit (orbit.vidorahub.com)",
  "Vidorahub Ecosystem",
  "Vidorahub Studio",
  "Partnership / Collaboration",
  "Product Demo / Feedback",
];

const TIMELINES = ["Urgent (1–2 Weeks)", "Standard (1 Month)", "Flexible / Ongoing"];

export function ContactClient() {
  const [mode, setMode] = useState<InquiryMode>("services");
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["Web Development", "AI Integration"]);
  const [timeline, setTimeline] = useState("Standard (1 Month)");
  const [name, setName] = useState("");
  const [senderContact, setSenderContact] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"phone" | "email" | "brief" | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const options = mode === "services" ? SERVICE_OPTIONS : PRODUCT_OPTIONS;

  const switchMode = (nextMode: InquiryMode) => {
    setMode(nextMode);
    setSelectedTopics(
      nextMode === "services"
        ? ["Web Development", "AI Integration"]
        : ["Orbit (orbit.vidorahub.com)"],
    );
    setSubmitted(false);
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic],
    );
  };

  const handleCopy = async (value: string, field: "phone" | "email" | "brief") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const buildBriefText = () => {
    const modeLabel = mode === "services" ? "Service Company Inquiry" : "Vidorahub / Orbit Product Inquiry";
    return [
      `Inquiry Type: ${modeLabel}`,
      `Name: ${name || "Not specified"}`,
      `Reply Contact: ${senderContact || "Not specified"}`,
      company ? `Company / Brand: ${company}` : null,
      `Topics: ${selectedTopics.length ? selectedTopics.join(", ") : "General"}`,
      `Timeline: ${timeline}`,
      "",
      "Project / Message Details:",
      message || "Let's connect and discuss further.",
    ]
      .filter((line) => line !== null)
      .join("\n");
  };

  const briefText = buildBriefText();
  const mailtoLink = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `[${mode === "services" ? "Project Inquiry" : "Vidorahub / Orbit"}] ${name || "New Inquiry"}`,
  )}&body=${encodeURIComponent(briefText)}`;

  const whatsappLink = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(briefText)}`;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-container-max px-margin-mobile pb-28 pt-36 md:px-10 md:pt-44">
      {/* Header */}
      <section className="mb-14">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-200">
          <Icon name="phone" className="h-3.5 w-3.5" />
          <span>Direct Contact · Founder &amp; Service Studio</span>
        </div>

        <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl md:text-6xl">
          Let&apos;s Build Something{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 bg-clip-text text-transparent">
            Extraordinary Together
          </span>
        </h1>
        <p className="max-w-2xl font-mono text-sm leading-relaxed text-on-surface-variant md:text-base">
          Whether you want to partner with <strong className="text-on-surface">Vidorahub &amp; Orbit</strong> or hire our service company for{" "}
          <strong className="text-on-surface">Web Development, AI Integration, SaaS, or Custom Engineering</strong> — reach out directly below.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Direct Contact Details */}
        <div className="space-y-6 lg:col-span-5">
          {/* Phone Card */}
          <div className="glass-panel rounded-3xl border border-cyan-400/20 p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-300">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                Call / WhatsApp
              </span>
            </div>

            <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-primary/70">
              Phone Number
            </p>
            <a
              href={CONTACT_INFO.phoneHref}
              className="mb-5 block text-3xl font-extrabold tracking-tight text-on-surface transition-colors hover:text-cyan-300"
            >
              {CONTACT_INFO.phone}
            </a>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-on-surface px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-surface transition-transform hover:scale-105"
              >
                <Icon name="phone" className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-200 transition-colors hover:bg-emerald-400/20"
              >
                <span>WhatsApp</span>
                <Icon name="arrow_up_right" className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.phone, "phone")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-on-surface-variant transition-colors hover:text-on-surface"
              >
                <Icon name={copiedField === "phone" ? "check" : "copy"} className="h-3.5 w-3.5" />
                <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Email Card */}
          <div className="glass-panel rounded-3xl border border-purple-400/20 p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-300/25 bg-purple-300/10 text-purple-300">
                <Icon name="mail" className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-purple-200">
                Fast Response
              </span>
            </div>

            <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-primary/70">
              Email Address
            </p>
            <a
              href={CONTACT_INFO.emailHref}
              className="mb-5 block break-all text-xl font-extrabold tracking-tight text-on-surface transition-colors hover:text-purple-300 sm:text-2xl"
            >
              {CONTACT_INFO.email}
            </a>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-2 rounded-full bg-on-surface px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-surface transition-transform hover:scale-105"
              >
                <Icon name="mail" className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-on-surface-variant transition-colors hover:text-on-surface"
              >
                <Icon name={copiedField === "email" ? "check" : "copy"} className="h-3.5 w-3.5" />
                <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Ecosystem Links */}
          <div className="glass-panel rounded-3xl border border-white/10 p-7">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-primary/70">
              Vidorahub &amp; Orbit Properties
            </p>
            <div className="space-y-3 font-mono text-xs">
              <a
                href="https://orbit.vidorahub.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-on-surface transition-colors hover:border-cyan-300/40"
              >
                <span>Orbit · orbit.vidorahub.com</span>
                <Icon name="arrow_up_right" className="h-4 w-4 text-cyan-300" />
              </a>
              <a
                href="https://www.vidorahub.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-on-surface transition-colors hover:border-cyan-300/40"
              >
                <span>Vidorahub · vidorahub.com</span>
                <Icon name="arrow_up_right" className="h-4 w-4 text-cyan-300" />
              </a>
              <Link
                href="/products"
                className="flex items-center justify-between rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-cyan-200 transition-colors hover:bg-cyan-300/15"
              >
                <span>Browse All Our Products in Detail</span>
                <Icon name="arrow_right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Project & Inquiry Builder */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-3xl border border-white/10 p-6 md:p-10"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary/70">
                  Project &amp; Partnership Brief
                </p>
                <h2 className="mt-1 text-2xl font-bold text-on-surface">
                  Configure Your Inquiry
                </h2>
              </div>

              {/* Dual-perspective switch */}
              <div className="inline-flex rounded-full border border-white/10 bg-black/40 p-1">
                <button
                  type="button"
                  onClick={() => switchMode("services")}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                    mode === "services"
                      ? "bg-purple-300 font-bold text-[#050505]"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Hire Services
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("products")}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                    mode === "products"
                      ? "bg-cyan-300 font-bold text-[#050505]"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Vidorahub / Orbit
                </button>
              </div>
            </div>

            {/* Topic chips */}
            <div className="mb-7">
              <label className="mb-3 block font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant">
                {mode === "services" ? "What services do you need?" : "Which product or topic?"}
              </label>
              <div className="flex flex-wrap gap-2.5">
                {options.map((topic) => {
                  const active = selectedTopics.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleTopic(topic)}
                      className={`rounded-full border px-4 py-2 font-mono text-xs transition-all ${
                        active
                          ? "border-cyan-300/60 bg-cyan-300/15 text-cyan-200"
                          : "border-white/10 bg-white/[0.03] text-on-surface-variant hover:border-white/25 hover:text-on-surface"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div className="mb-7">
              <label className="mb-3 block font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant">
                Target Timeline
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {TIMELINES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTimeline(item)}
                    className={`rounded-xl border px-4 py-2.5 font-mono text-xs transition-all ${
                      timeline === item
                        ? "border-on-surface bg-on-surface font-bold text-surface"
                        : "border-white/10 bg-white/[0.02] text-on-surface-variant hover:border-white/25"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 font-mono text-sm text-on-surface placeholder:text-on-surface-variant/45 focus:border-cyan-300/50 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-reply" className="mb-2 block font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                  Your Email or Phone *
                </label>
                <input
                  id="contact-reply"
                  type="text"
                  required
                  value={senderContact}
                  onChange={(e) => setSenderContact(e.target.value)}
                  placeholder="you@company.com or +91..."
                  className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 font-mono text-sm text-on-surface placeholder:text-on-surface-variant/45 focus:border-cyan-300/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="contact-company" className="mb-2 block font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                Company / Brand (Optional)
              </label>
              <input
                id="contact-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Startup, Agency, or Organization name"
                className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 font-mono text-sm text-on-surface placeholder:text-on-surface-variant/45 focus:border-cyan-300/50 focus:outline-none"
              />
            </div>

            <div className="mb-7">
              <label htmlFor="contact-message" className="mb-2 block font-mono text-xs uppercase tracking-wider text-on-surface-variant">
                Project Goals or Questions *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you want to build (website, AI integration, SaaS product, automation, or Orbit collaboration)..."
                className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 font-mono text-sm text-on-surface placeholder:text-on-surface-variant/45 focus:border-cyan-300/50 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="magnetic-effect flex w-full items-center justify-center gap-2.5 rounded-full bg-on-surface px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest text-surface transition-transform hover:scale-[1.01]"
            >
              <Icon name="send" className="h-4 w-4" />
              <span>Prepare &amp; Send Inquiry</span>
            </button>

            {submitted && (
              <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5">
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-200">
                  ✓ Brief Ready! Choose how to deliver it directly:
                </p>
                <p className="mb-4 font-mono text-xs text-on-surface-variant">
                  Send your prepared inquiry straight to <strong className="text-on-surface">{CONTACT_INFO.email}</strong> or via WhatsApp on <strong className="text-on-surface">{CONTACT_INFO.phone}</strong>.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoLink}
                    className="inline-flex items-center gap-2 rounded-full bg-on-surface px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-surface"
                  >
                    <Icon name="mail" className="h-3.5 w-3.5" />
                    <span>Open Email App</span>
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/15 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-emerald-100"
                  >
                    <span>Send via WhatsApp</span>
                    <Icon name="arrow_up_right" className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(briefText, "brief")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-on-surface"
                  >
                    <Icon name={copiedField === "brief" ? "check" : "copy"} className="h-3.5 w-3.5" />
                    <span>{copiedField === "brief" ? "Copied Brief" : "Copy Brief"}</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
