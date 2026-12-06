import type { Metadata } from "next";
import {
  Accessibility,
  Gauge,
  Lock,
  Search,
  ShieldCheck,
  Timer,
  Zap,
} from "lucide-react";

import { generateSeoMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { DarkShell } from "@/components/DarkShell";
import { Stars } from "@/components/home/shapes";
import { AuditGauge } from "@/components/sections/audit/AuditGauge";
import { AuditTool } from "@/components/sections/audit/AuditTool";

export const metadata: Metadata = generateSeoMetadata({
  title: "Free Website Audit — SEO & Speed Report",
  description:
    "Get a free website audit powered by Google PageSpeed Insights. Discover performance issues, SEO gaps, and accessibility problems in under 2 minutes.",
  canonical: "/audit",
  keywords: [
    "free website audit",
    "website performance audit",
    "page speed test",
    "SEO audit tool",
    "core web vitals check",
    "website health check",
  ],
});

const FEATURES = [
  "Performance",
  "SEO",
  "Accessibility",
  "Best Practices",
  "Core Web Vitals",
];

const CHECKS = [
  {
    Icon: Gauge,
    title: "Performance",
    text: "How fast your pages load and become usable on a real mobile connection.",
  },
  {
    Icon: Timer,
    title: "Core Web Vitals",
    text: "LCP, INP, CLS, FCP and TTFB — the speed signals Google uses for ranking.",
  },
  {
    Icon: Search,
    title: "SEO",
    text: "Titles, meta descriptions, crawlability and the technical basics search engines expect.",
  },
  {
    Icon: Accessibility,
    title: "Accessibility",
    text: "Contrast, labels and structure that decide whether everyone can use your site.",
  },
  {
    Icon: ShieldCheck,
    title: "Best Practices",
    text: "Security, modern standards and the browser errors that quietly erode trust.",
  },
];

const rise = "animate-rise motion-reduce:animate-none";
const settle = "animate-settle motion-reduce:animate-none";
const delay = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

const auditUrl = `${siteConfig.url}/audit`;

const auditSchemas = [
  {
    "@context": "https://schema.org",
    // Service, not WebApplication/SoftwareApplication: Google requires
    // aggregateRating or review on those, and we have none to show.
    "@type": "Service",
    name: "Free Website Audit",
    serviceType: "Website audit",
    url: auditUrl,
    areaServed: ["US", "GB", "EU", "AU"],
    description:
      "Free website audit powered by Google PageSpeed Insights: performance, SEO, accessibility, best practices, and Core Web Vitals.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  },
  getBreadcrumbSchema([
    { name: "Home", url: siteConfig.url, position: 1 },
    { name: "Free Website Audit", url: auditUrl, position: 2 },
  ]),
];

export default function AuditPage() {
  return (
    <DarkShell>
      <JsonLd data={auditSchemas} />
      {/* Hero */}
      <section aria-labelledby="audit-hero-heading" className="relative isolate overflow-hidden">
        <Stars count={20} seed={71} shooting />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-16 lg:grid-cols-2 lg:px-8 lg:pt-16 lg:pb-20">
          <div>
            <p
              className={`${rise} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-neutral-300 uppercase`}
              style={delay(0.05)}
            >
              <Zap className="size-3.5" aria-hidden="true" />
              Powered by Google PageSpeed Insights
            </p>

            <h1
              id="audit-hero-heading"
              className={`${settle} mt-7 text-5xl leading-[1.05] font-light tracking-tight text-white sm:text-6xl`}
              style={delay(0.15)}
            >
              Free Website Performance Audit
            </h1>

            <p
              className={`${settle} mt-6 max-w-lg text-base leading-relaxed text-neutral-400`}
              style={delay(0.3)}
            >
              Get a personalised report in under 2 minutes. Discover what&apos;s
              slowing your site and where you&apos;re losing organic traffic — for
              free.
            </p>

            <ul className={`${rise} mt-8 flex flex-wrap gap-2`} style={delay(0.45)}>
              {FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-neutral-300"
                >
                  {feat}
                </li>
              ))}
            </ul>

            <p
              className={`${rise} mt-8 flex items-center gap-2 text-xs text-neutral-500`}
              style={delay(0.55)}
            >
              <Lock className="size-3.5" aria-hidden="true" />
              Your information is private and never shared or sold.
            </p>
          </div>

          <div className={rise} style={delay(0.2)}>
            <AuditGauge />
          </div>
        </div>
      </section>

      {/* Multi-step tool */}
      <section aria-label="Website audit tool" className="relative px-0 pt-4 pb-24">
        <AuditTool />
      </section>

      {/* What we check */}
      <section aria-labelledby="audit-checks-heading" className="border-t border-white/10 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] text-neutral-500 uppercase">What the audit covers</p>
            <h2
              id="audit-checks-heading"
              className="mt-4 text-3xl leading-tight font-light tracking-tight text-white sm:text-4xl"
            >
              Five areas that decide how your site performs
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CHECKS.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="group rounded-[1.75rem] border border-white/10 bg-white/2 p-6 transition-colors duration-500 hover:border-white/30 hover:bg-white/5"
              >
                <span className="flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors duration-500 group-hover:bg-white group-hover:text-black">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-light text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </DarkShell>
  );
}
