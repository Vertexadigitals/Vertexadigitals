"use client";

import { DarkHero } from "@/components/dark/kit";
import { ConversationFigure } from "@/components/dark/ConversationFigure";

export function ContactHero() {
  return (
    <DarkHero
      id="contact-hero-heading"
      eyebrow="Contact"
      title="Let's build something exceptional."
      description={
        <p>
          Tell us about your project — what you&apos;re building, where
          you&apos;re stuck, or what outcomes matter most. We respond within
          24-48 hours with a clear path forward.
        </p>
      }
      visual={<ConversationFigure />}
    />
  );
}
