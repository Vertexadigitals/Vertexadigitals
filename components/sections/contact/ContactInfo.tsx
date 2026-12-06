import { ArrowUpRight, Calendar, Check, Clock, Globe } from "lucide-react";

import { siteConfig } from "@/lib/site-config";
import { founders } from "@/lib/about-content";
import { Orb, SPHERE_FILL } from "@/components/home/shapes";

const trustSignals = [
  "Senior-led execution — work directly with founders, no account managers",
  "Transparent pricing — clear proposals, no hidden costs",
  "Foreign-market focused — built for US, UK, EU, AU standards",
  "Senior expertise across all six core services",
  "Measurable outcomes, not vague deliverables",
];

const details = [
  { Icon: Clock, label: "Response Time", value: "Within 24-48 hours, every time" },
  {
    Icon: Calendar,
    label: "Working Hours",
    value: "Monday – Friday · 10:00 AM – 11:00 PM IST",
    note: "Covers all major business hours across US, UK, EU, AU",
  },
  { Icon: Globe, label: "Markets We Serve", value: siteConfig.areaServed.join(" · ") },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-10">
      {/* Direct line */}
      <a
        href={`mailto:${siteConfig.contact.email}`}
        className="group relative isolate block overflow-hidden rounded-[2rem] border border-white/15 bg-linear-to-br from-white/8 to-white/2 p-8 transition-colors duration-500 hover:border-white/40"
      >
        <Orb className="absolute -top-16 -right-16 -z-10 size-48 opacity-70 transition-transform duration-700 group-hover:scale-110" />
        <p className="text-[11px] tracking-[0.22em] text-neutral-400 uppercase">Email us directly</p>
        <p className="mt-4 text-lg font-light whitespace-nowrap text-white sm:text-xl lg:text-[1.35rem] xl:text-2xl">{siteConfig.contact.email}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors group-hover:text-white">
          Write to a founder
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
        </span>
      </a>

      {/* Details */}
      <dl className="divide-y divide-white/10 border-y border-white/10">
        {details.map(({ Icon, label, value, note }) => (
          <div key={label} className="flex gap-5 py-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
              <Icon className="size-4.5" aria-hidden="true" />
            </span>
            <div>
              <dt className="text-[11px] tracking-[0.2em] text-neutral-500 uppercase">{label}</dt>
              <dd className="mt-1 text-base font-light text-white">{value}</dd>
              {note && <dd className="mt-1 text-xs text-neutral-500">{note}</dd>}
            </div>
          </div>
        ))}
      </dl>

      {/* Who you'll talk to */}
      <div className="flex items-center gap-5">
        <div className="flex -space-x-3">
          {founders.map((founder) => (
            <span
              key={founder.name}
              title={founder.name}
              className="flex size-12 items-center justify-center rounded-full border-2 border-black text-xs tracking-wider text-white"
              style={{ background: SPHERE_FILL }}
            >
              {initials(founder.name)}
            </span>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-neutral-400">
          You&apos;ll talk to one of our <span className="text-white">{founders.length} founders</span> — never an
          account manager.
        </p>
      </div>

      {/* Why founders choose Vertexa */}
      <div>
        <h2 className="text-[11px] tracking-[0.22em] text-neutral-500 uppercase">Why founders choose Vertexa</h2>
        <ul className="mt-5 flex flex-col gap-3.5">
          {trustSignals.map((signal) => (
            <li key={signal} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-(--fig-mid) text-black">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-neutral-300">{signal}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
