"use client";

import { motion } from "framer-motion";
import { Eye, Globe, Target, Users, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Eyebrow, Reveal } from "@/components/home/primitives";
import { Orb, Stars } from "@/components/home/shapes";

type Reason = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const reasons: Reason[] = [
  {
    icon: Globe,
    title: "Global Standards",
    description:
      "We don't run on local shortcuts. Our process, code quality, design standards, and reporting are benchmarked against the best agencies in New York, London, and Sydney — because that's where our clients operate and that's the bar that matters.",
  },
  {
    icon: Users,
    title: "Senior-Led Execution",
    description:
      "Every line of code, every design decision, every strategic call is touched by a founder. We don't outsource your project to junior teams or external freelancers. The people who win your business are the same people who ship your work.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    description:
      "Clear scopes. Honest timelines. Weekly progress reports. Real-time access to project boards. You'll always know what's being built, where blockers are, and what's coming next. No surprises, no hidden agendas, no padded invoices.",
  },
  {
    icon: Target,
    title: "Performance Obsessed",
    description:
      "We measure what matters: organic rankings, conversion rates, cost per acquisition, page speed, lifetime value. Beautiful work that doesn't move metrics is decoration. We build for outcomes that show up in your dashboards.",
  },
];

/** Glowing core with expanding ripples — the hub the reasons connect to. */
function Core() {
  return (
    <div aria-hidden="true" className="relative mx-auto flex size-64 items-center justify-center xl:size-72">
      {[0, 1.2, 2.4].map((d) => (
        <span
          key={d}
          className="absolute inset-[18%] animate-ripple rounded-full border border-white/40 motion-reduce:hidden"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      <span className="absolute inset-[20%] rounded-full bg-(--fig-glow) opacity-25 blur-3xl" />
      <Orb className="relative size-[58%] animate-float motion-reduce:animate-none" />
      <span className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-white/15 motion-reduce:animate-none" />
    </div>
  );
}

function ReasonCard({ reason, align, index }: { reason: Reason; align: "left" | "right"; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "right" ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative rounded-[2rem] border border-white/10 bg-white/2 p-7 transition-colors duration-500 hover:border-white/30 hover:bg-white/5",
        align === "right" ? "lg:text-right" : "lg:text-left"
      )}
    >
      {/* Connector toward the core (desktop) — lights up on hover */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 hidden h-px w-12 bg-white/15 transition-colors duration-500 group-hover:bg-white lg:block xl:w-16",
          align === "right" ? "left-full" : "right-full"
        )}
      >
        <span
          className={cn(
            "absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white",
            align === "right" ? "right-0" : "left-0"
          )}
        />
      </span>

      <div className={cn("flex items-center gap-4", align === "right" && "lg:flex-row-reverse")}>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
          <reason.icon className="size-4.5" aria-hidden="true" />
        </span>
        <h3 className="text-xl font-light text-white">{reason.title}</h3>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-neutral-400">{reason.description}</p>
    </motion.div>
  );
}

export function WhyVertexa() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative isolate overflow-clip px-6 py-24 sm:py-32"
    >
      <Stars count={14} seed={33} />
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Why Vertexa</Eyebrow>
          <h2
            id="why-heading"
            className="mt-6 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Why ambitious global brands choose our digital agency
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            We&apos;re a small team by design. That&apos;s not a limitation —
            it&apos;s our edge. Every founder is hands-on. Every client gets
            senior attention. Every project meets the standards we&apos;d want
            for our own brand. It&apos;s the same reason ambitious companies
            choose a senior-led digital agency over a bloated network shop —
            they want the people who pitch the work to be the people who ship
            it.
          </p>
        </Reveal>

        <div className="mt-16 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-16 xl:gap-x-20">
          <div className="flex flex-col gap-6 lg:order-1">
            <ReasonCard reason={reasons[0]} align="right" index={0} />
            <ReasonCard reason={reasons[1]} align="right" index={1} />
          </div>
          <div className="order-first py-6 lg:order-2 lg:py-0">
            <Core />
          </div>
          <div className="flex flex-col gap-6 lg:order-3">
            <ReasonCard reason={reasons[2]} align="left" index={2} />
            <ReasonCard reason={reasons[3]} align="left" index={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
