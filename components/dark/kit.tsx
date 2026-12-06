"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Plus, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Eyebrow, Reveal, revealUp, stagger } from "@/components/home/primitives";
import { CAPSULE_FILL, Orb, Stars } from "@/components/home/shapes";

// Building blocks for every dark-design page (wrap the page in DarkShell).
// Pages compose these instead of styling sections from scratch, so the
// whole site shares one look.

export const pillClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/80 px-7 py-2.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:bg-white hover:text-black";

export const solidPillClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-2.5 text-xs font-semibold tracking-[0.18em] text-black uppercase transition-colors duration-300 hover:bg-neutral-200";

export type LinkAction = { label: string; href: string };

const rise = "animate-rise motion-reduce:animate-none";
const settle = "animate-settle motion-reduce:animate-none";
const delay = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

/**
 * Page hero: eyebrow, H1, description and actions, with an optional visual
 * on the right. Entrance is CSS-animated so it plays on first paint.
 */
export function DarkHero({
  id,
  eyebrow,
  title,
  description,
  actions,
  visual,
  children,
}: {
  id: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: LinkAction[];
  visual?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden">
      <Stars count={18} seed={id.length * 7} shooting />
      <div
        className={cn(
          "mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-20 lg:px-8 lg:pt-16 lg:pb-24",
          visual && "lg:grid-cols-2"
        )}
      >
        <div className={cn(!visual && "mx-auto max-w-4xl text-center")}>
          {eyebrow && (
            <div className={rise} style={delay(0.05)}>
              <Eyebrow className={cn(!visual && "mx-auto")}>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1
            id={id}
            className={`${settle} mt-7 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl`}
            style={delay(0.15)}
          >
            {title}
          </h1>
          {description && (
            <div
              className={cn(
                settle,
                "mt-6 text-base leading-relaxed text-neutral-400 sm:text-lg",
                visual ? "max-w-xl" : "mx-auto max-w-3xl"
              )}
              style={delay(0.3)}
            >
              {description}
            </div>
          )}
          {actions && actions.length > 0 && (
            <div
              className={cn(rise, "mt-9 flex flex-wrap gap-4", !visual && "justify-center")}
              style={delay(0.45)}
            >
              {actions.map((a, i) => (
                <Link key={a.href} href={a.href} className={i === 0 ? solidPillClass : pillClass}>
                  {a.label}
                </Link>
              ))}
            </div>
          )}
          {children}
        </div>
        {visual && (
          <div className={rise} style={delay(0.2)}>
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Section wrapper with an eyebrow + heading header. With an intro (and
 * not centred), the header splits into two columns on desktop: heading on
 * the left, intro on the right.
 */
export function DarkSection({
  id,
  eyebrow,
  heading,
  intro,
  center,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  heading: React.ReactNode;
  intro?: React.ReactNode;
  center?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  const split = Boolean(intro) && !center;
  return (
    <section aria-labelledby={id} className={cn("relative px-6 py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-7xl">
        <Reveal
          className={cn(
            center ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
            split && "grid max-w-none gap-8 lg:grid-cols-12 lg:items-end lg:gap-14"
          )}
        >
          <div className={cn(split && "lg:col-span-6")}>
            {eyebrow && <Eyebrow className={cn(center && "mx-auto")}>{eyebrow}</Eyebrow>}
            <h2
              id={id}
              className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {heading}
            </h2>
          </div>
          {intro && (
            <div
              className={cn(
                "text-sm leading-relaxed text-neutral-400 sm:text-base",
                split ? "lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-10" : "mt-6"
              )}
            >
              {intro}
            </div>
          )}
        </Reveal>
        {children && <div className="mt-14">{children}</div>}
      </div>
    </section>
  );
}

/**
 * Numbered points as glass cards: outlined number that turns emerald on
 * hover, an accent line that extends, a soft glow and a slight lift.
 * Two columns by default; pass columns={1} beside a sticky heading.
 */
export function NumberedPoints({
  points,
  className,
  columns = 2,
}: {
  points: { title?: string; text: React.ReactNode }[];
  className?: string;
  columns?: 1 | 2;
}) {
  return (
    <motion.ol
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={stagger}
      className={cn(
        "grid grid-cols-1 gap-4",
        columns === 2 && "md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2",
        className
      )}
    >
      {points.map((p, i) => (
        <motion.li
          key={i}
          variants={revealUp}
          className="group relative isolate overflow-hidden rounded-[1.75rem] border border-white/10 bg-linear-to-b from-white/5 to-white/1 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 sm:p-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 -z-10 size-48 rounded-full bg-(--fig-glow) opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-25"
          />
          <div className="flex items-center justify-between gap-4">
            <span className="text-5xl leading-none font-light text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] group-hover:[-webkit-text-stroke:1px_var(--fig-mid)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-16 origin-right scale-x-50 bg-white/20 transition-all duration-500 group-hover:scale-x-100 group-hover:bg-(--fig-mid)"
            />
          </div>
          {p.title && <h3 className="mt-8 text-xl font-light text-white sm:text-2xl">{p.title}</h3>}
          <div className={cn("text-sm leading-relaxed text-neutral-400 sm:text-[15px]", p.title ? "mt-3" : "mt-8")}>
            {p.text}
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}

/** Cards whose icon tile inverts on hover. */
export function FeatureCards({
  items,
  columns = 3,
}: {
  items: { icon?: LucideIcon; title: string; text: React.ReactNode; href?: string }[];
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <motion.ul
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={stagger}
      className={cn("grid grid-cols-1 gap-4", cols)}
    >
      {items.map(({ icon: Icon, title, text, href }, i) => {
        const inner = (
          <>
            <div className="flex items-start justify-between">
              <span className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                {Icon ? <Icon className="size-5" aria-hidden="true" /> : <span className="text-xs">{String(i + 1).padStart(2, "0")}</span>}
              </span>
              {href && (
                <ArrowUpRight
                  className="size-5 text-neutral-500 transition-all duration-500 group-hover:rotate-45 group-hover:text-white"
                  aria-hidden="true"
                />
              )}
            </div>
            <h3 className="mt-8 text-xl font-light text-white">{title}</h3>
            <div className="mt-3 text-sm leading-relaxed text-neutral-400">{text}</div>
          </>
        );
        const cardClass =
          "group relative flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-white/2 p-7 transition-colors duration-500 hover:border-white/30 hover:bg-white/5 sm:p-8";
        return (
          <motion.li key={title} variants={revealUp}>
            {href ? (
              <Link href={href} className={cardClass}>
                {inner}
              </Link>
            ) : (
              <div className={cardClass}>{inner}</div>
            )}
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

/**
 * FAQ: sticky intro + "still have a question?" card on the left, and an
 * editorial numbered list on the right — the open question gets an
 * emerald accent bar and number, and its + turns into ×.
 */
export function DarkFAQ({
  id,
  eyebrow = "Frequently Asked",
  heading,
  faqs,
}: {
  id: string;
  eyebrow?: string;
  heading: React.ReactNode;
  faqs: { question: string; answer: string }[];
}) {
  return (
    <section aria-labelledby={id} className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id={id}
              className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-400">
              {faqs.length} answers to the questions we hear most often.
            </p>

            <div className="relative isolate mt-10 overflow-hidden rounded-[1.75rem] border border-white/12 bg-linear-to-br from-white/8 to-white/2 p-7">
              <Orb className="absolute -top-16 -right-16 -z-10 size-32 opacity-60" />
              <p className="text-xl font-light text-white">Still have a question?</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Ask a founder directly — we reply within 24–48 hours.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={siteConfig.cta.href} className={solidPillClass}>
                  Ask us
                </Link>
                <a href={`mailto:${siteConfig.contact.email}`} className={pillClass}>
                  Email
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={stagger}
          className="lg:col-span-8"
        >
          <Accordion className="border-t border-white/10">
            {faqs.map((faq, index) => (
              <motion.div key={faq.question} variants={revealUp}>
                <AccordionItem
                  value={`${id}-${index}`}
                  className="group/item relative border-b border-white/10 transition-colors duration-500 not-last:border-white/10 data-open:bg-white/3"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-full w-0.5 origin-top scale-y-0 bg-(--fig-mid) transition-transform duration-500 group-data-open/item:scale-y-100"
                  />
                  <AccordionTrigger className="items-center gap-5 py-7 pr-2 pl-5 text-left hover:text-white focus-visible:ring-white focus-visible:ring-offset-black sm:gap-8 sm:pl-6 **:data-[slot=accordion-trigger-icon]:hidden">
                    <span className="w-6 shrink-0 text-xs text-neutral-500 tabular-nums transition-colors duration-300 group-aria-expanded/accordion-trigger:text-(--fig-mid)">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-base font-light text-white transition-transform duration-300 group-hover/accordion-trigger:translate-x-1 sm:text-xl">
                      {faq.question}
                    </span>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-500 group-hover/accordion-trigger:border-white/60 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:border-white group-aria-expanded/accordion-trigger:bg-white group-aria-expanded/accordion-trigger:text-black">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pr-6 pb-8 pl-5 sm:pr-16 sm:pl-20">
                    <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/** Closing call-to-action panel with floating planets. */
export function DarkCTA({
  id,
  eyebrow = "Ready to Start?",
  heading,
  text,
  primary,
  secondary,
}: {
  id: string;
  eyebrow?: string;
  heading: React.ReactNode;
  text?: React.ReactNode;
  primary: LinkAction;
  secondary?: LinkAction & { external?: boolean };
}) {
  return (
    <section aria-labelledby={id} className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative isolate mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2.5rem] border border-white/10 bg-linear-to-br from-white/4 to-transparent px-8 py-16 sm:px-14 sm:py-20 lg:grid-cols-2">
        <Stars count={18} seed={55} shooting />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="relative z-10"
        >
          <motion.p variants={revealUp} className="text-xs tracking-[0.25em] text-neutral-400 uppercase">
            {eyebrow}
          </motion.p>
          <motion.h2
            id={id}
            variants={revealUp}
            className="mt-5 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {heading}
          </motion.h2>
          {text && (
            <motion.div variants={revealUp} className="mt-6 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
              {text}
            </motion.div>
          )}
          <motion.div variants={revealUp} className="mt-9 flex flex-wrap gap-4">
            <Link href={primary.href} className={pillClass}>
              {primary.label}
            </Link>
            {secondary &&
              (secondary.external ? (
                <a href={secondary.href} className={pillClass}>
                  {secondary.label}
                </a>
              ) : (
                <Link href={secondary.href} className={pillClass}>
                  {secondary.label}
                </Link>
              ))}
          </motion.div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-[15%] rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
          <Orb className="absolute top-[18%] left-[22%] size-[52%] animate-float motion-reduce:animate-none" />
          <Orb className="absolute top-[8%] right-[6%] size-[16%] animate-float-delayed motion-reduce:animate-none" />
          <Orb className="absolute bottom-[10%] left-[8%] size-[11%] animate-float-delayed motion-reduce:animate-none" />
          <div
            className="absolute right-[4%] bottom-[14%] h-[46%] w-[15%] origin-bottom rotate-28 rounded-full shadow-[-20px_20px_50px_rgba(0,0,0,0.7)]"
            style={{ background: CAPSULE_FILL }}
          />
          <div className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-white/15 motion-reduce:animate-none" />
        </motion.div>
      </div>
    </section>
  );
}

const LG_COLS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/**
 * Process steps on a line that fills as it scrolls past — vertical on
 * mobile, horizontal on desktop.
 */
export function ProcessTimeline({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 0.85", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <div ref={trackRef} className="relative">
      <div aria-hidden="true" className="absolute top-6 right-0 left-0 hidden h-px bg-white/10 lg:block">
        <motion.div className="h-full origin-left bg-linear-to-r from-white/40 to-white" style={{ scaleX: progress }} />
      </div>
      <div aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-px bg-white/10 lg:hidden">
        <motion.div className="h-full w-full origin-top bg-linear-to-b from-white/40 to-white" style={{ scaleY: progress }} />
      </div>

      <motion.ol
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className={cn("relative grid grid-cols-1 gap-12 lg:gap-10", LG_COLS[steps.length] ?? "lg:grid-cols-4")}
      >
        {steps.map((step) => (
          <motion.li key={step.number} variants={revealUp} className="group relative pl-20 lg:pl-0">
            <span className="absolute top-0 left-0 flex size-12 items-center justify-center rounded-full border border-white/20 bg-black text-sm text-white shadow-[0_0_0_8px_#000] transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black lg:relative">
              {step.number}
            </span>
            <h3 className="text-2xl font-light text-white lg:mt-10">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">{step.description}</p>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}

/** Wrapping chips (tools, platforms, tags) that invert on hover. */
export function ToolChips({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {tools.map((tool) => (
        <li
          key={tool}
          className="rounded-full border border-white/15 bg-white/3 px-5 py-2.5 text-sm text-neutral-200 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
        >
          {tool}
        </li>
      ))}
    </ul>
  );
}
