import Link from "next/link";

import { HeroFigure } from "@/components/home/HeroFigure";
import { Stars } from "@/components/home/shapes";
import { siteConfig } from "@/lib/site-config";

const bottomLinks = [
  { label: "Free Audit", href: "/audit" },
  { label: "Case Studies", href: "/resources/case-studies" },
  { label: "Blog", href: "/resources/blogs" },
  { label: "About", href: "/about" },
];

// Entrance animations are CSS (`animate-rise` + per-element delay), so
// they play on first paint without waiting for hydration.
const rise = "animate-rise motion-reduce:animate-none";
const settle = "animate-settle motion-reduce:animate-none";
const delay = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

const pill =
  "inline-flex items-center justify-center rounded-full border border-white/80 px-7 py-2.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:bg-white hover:text-black";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <Stars count={24} seed={11} shooting />

      <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl grid-cols-1 items-center gap-6 px-6 pt-10 pb-24 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pt-0">
        <div className="relative z-10 max-w-xl">
          <h1 id="hero-heading" className="font-light tracking-tight text-white">
            <span
              className={`${settle} block text-5xl leading-[1.05] sm:text-6xl lg:text-7xl`}
              style={delay(0.1)}
            >
              Digital Agency
            </span>
            <span
              className={`${settle} mt-3 block text-2xl text-neutral-200 sm:text-3xl`}
              style={delay(0.25)}
            >
              Built for Ambitious Global Brands
            </span>
          </h1>

          <p
            className={`${settle} mt-7 max-w-md text-sm leading-relaxed text-neutral-400`}
            style={delay(0.4)}
          >
            We design, build, and scale digital experiences for ambitious
            brands across the US, UK, EU, and Australia — web, SEO, paid ads,
            branding, and content under one roof.
          </p>

          {/* Four dots lighting up in sequence */}
          <div className={`${rise} mt-6 flex gap-2.5`} style={delay(0.5)} aria-hidden="true">
            {[0, 0.6, 1.2, 1.8].map((d) => (
              <span
                key={d}
                className="size-2 animate-dot rounded-full bg-white motion-reduce:animate-none"
                style={{ animationDelay: `${d}s` }}
              />
            ))}
          </div>

          <div className={`${rise} mt-9 flex flex-wrap gap-4`} style={delay(0.6)}>
            <Link href={siteConfig.cta.href} className={pill}>
              {siteConfig.cta.label}
            </Link>
            <Link href="/services" className={pill}>
              Our Services
            </Link>
          </div>
        </div>

        <div className={`${rise} flex justify-center lg:justify-end`} style={delay(0.2)}>
          <HeroFigure />
        </div>
      </div>

      <nav
        aria-label="Quick links"
        className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl flex-wrap gap-x-10 gap-y-2 px-6 pb-8 text-sm text-neutral-400 lg:px-8"
      >
        {bottomLinks.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
