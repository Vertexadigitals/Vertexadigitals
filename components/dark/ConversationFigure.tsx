import { Mail } from "lucide-react";

import { Orb } from "@/components/home/shapes";

// Hero visual for /contact: an illustrative chat — a visitor's message,
// a founder typing, then the reply — floating around a glowing envelope
// planet. The bubbles fade in one after another with CSS delays.
const bubble =
  "animate-rise rounded-[1.4rem] border px-4 py-3 text-sm leading-relaxed shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-md motion-reduce:animate-none";

export function ConversationFigure() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute top-1/2 left-1/2 size-[64%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
      <div className="absolute inset-[10%] animate-spin-slower rounded-full border border-dashed border-white/15 motion-reduce:animate-none" />

      {/* Envelope planet */}
      <div className="absolute top-1/2 left-1/2 size-[38%] -translate-1/2 animate-float motion-reduce:animate-none">
        <Orb className="size-full" />
        <span className="absolute top-1/2 left-1/2 flex size-[46%] -translate-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md">
          <Mail className="size-1/2" strokeWidth={1.4} />
        </span>
      </div>

      {/* Conversation */}
      <div
        className={`absolute top-[6%] left-0 max-w-[68%] rounded-bl-md border-white/15 bg-white/8 text-neutral-100 ${bubble}`}
        style={{ animationDelay: "0.6s" }}
      >
        We need a faster website and better SEO for the US market.
      </div>

      <div
        className={`absolute top-[33%] right-0 flex items-center gap-1.5 rounded-br-md border-white/15 bg-black/70 ${bubble}`}
        style={{ animationDelay: "1.4s" }}
      >
        {[0, 0.2, 0.4].map((d) => (
          <span
            key={d}
            className="size-1.5 animate-bounce rounded-full bg-white/70 motion-reduce:animate-none"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </div>

      <div
        className={`absolute right-0 bottom-[8%] max-w-[72%] rounded-br-md border-(--fig-mid)/40 bg-(--fig-mid)/15 text-white ${bubble}`}
        style={{ animationDelay: "2.2s" }}
      >
        <span className="mb-1 block text-[10px] tracking-[0.2em] text-(--fig-mid) uppercase">Founder · Vertexa</span>
        Great — let&apos;s start with a free audit. Proposal within 48 hours.
      </div>

      <span
        className="absolute bottom-[30%] left-[2%] animate-rise rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-[11px] text-neutral-300 motion-reduce:animate-none"
        style={{ animationDelay: "2.8s" }}
      >
        Reply in 24–48h
      </span>
    </div>
  );
}
