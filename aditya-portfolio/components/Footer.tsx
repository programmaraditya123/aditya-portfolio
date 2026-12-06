import Link from "next/link";
import { CONTACT_INFO, PRODUCTS } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-outline-variant/20 bg-surface-container-lowest">
      <div className="mx-auto max-w-container-max px-margin-mobile py-20 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Icon name="orbit" className="h-4 w-4" />
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">
                ADITYA <span className="text-cyan-300/80">× VIDORAHUB</span>
              </h2>
            </div>
            <p className="mb-6 max-w-md font-mono text-sm leading-relaxed text-on-surface-variant">
              Founder of Vidorahub &amp; Orbit (orbit.vidorahub.com) and engineering partner for custom web development, AI integration, and scalable full-stack software.
            </p>
            <div className="space-y-2.5 font-mono text-xs text-on-surface-variant">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-cyan-300"
              >
                <Icon name="phone" className="h-4 w-4 text-cyan-300/80" />
                <span>{CONTACT_INFO.phone} ({CONTACT_INFO.phoneFormatted})</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-cyan-300"
              >
                <Icon name="mail" className="h-4 w-4 text-cyan-300/80" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h5 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Navigation
            </h5>
            <ul className="space-y-3.5 font-mono text-sm">
              <li>
                <Link href="/" className="text-on-surface-variant transition-colors hover:text-on-surface">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-on-surface-variant transition-colors hover:text-cyan-300">
                  Our Products
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-on-surface-variant transition-colors hover:text-on-surface">
                  Services &amp; Solutions
                </Link>
              </li>
              <li>
                <Link href="/#timeline" className="text-on-surface-variant transition-colors hover:text-on-surface">
                  Founder Timeline
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-on-surface-variant transition-colors hover:text-cyan-300">
                  Contact Page
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h5 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Vidorahub Ecosystem
            </h5>
            <ul className="space-y-3.5 font-mono text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-on-surface-variant transition-colors hover:text-cyan-300"
                  >
                    <span>{product.name}</span>
                    <span className="text-[11px] text-primary/50">({product.displayUrl})</span>
                    <Icon name="arrow_up_right" className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 font-mono text-xs uppercase tracking-widest text-primary/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ADITYA · VIDORAHUB. ALL RIGHTS RESERVED.</p>
          <p>FOUNDER ECOSYSTEM × WEB &amp; AI ENGINEERING STUDIO</p>
        </div>
      </div>
    </footer>
  );
}
