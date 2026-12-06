"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/Icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products" },
  { label: "Services", href: "/#services" },
  { label: "Tech & AI", href: "/#expertise" },
  { label: "About", href: "/#timeline" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed left-1/2 top-4 z-[100] w-[92%] max-w-container-max -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-[#0b0b0c]/85 px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl md:px-7 md:py-3.5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <Icon name="orbit" className="h-4 w-4" />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-sans text-lg font-extrabold tracking-tight text-on-surface md:text-xl">
              ADITYA
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300/80 sm:inline">
              // VIDORAHUB
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`magnetic-effect font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "text-cyan-300"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className={`rounded-full px-5 py-2 font-mono text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 ${
              pathname === "/contact"
                ? "bg-cyan-300 text-[#050505]"
                : "bg-on-surface text-surface"
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-on-surface md:hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="h-4 w-4" />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-white/10 bg-[#0d0d0f]/95 p-5 shadow-2xl backdrop-blur-2xl md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? "border border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      : "bg-white/[0.03] text-on-surface-variant hover:bg-white/[0.06] hover:text-on-surface"
                  }`}
                >
                  <span>{item.label}</span>
                  <Icon name="arrow_right" className="h-3.5 w-3.5 opacity-60" />
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-on-surface px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-surface"
            >
              <span>Start a Project / Contact</span>
              <Icon name="arrow_up_right" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
