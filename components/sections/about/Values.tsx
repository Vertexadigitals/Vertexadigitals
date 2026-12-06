"use client";

import { Award, BarChart3, Eye, Handshake, Layers, type LucideIcon } from "lucide-react";

import { values } from "@/lib/about-content";
import { DarkSection, FeatureCards } from "@/components/dark/kit";

const iconMap: Record<string, LucideIcon> = { Award, Eye, Layers, BarChart3, Handshake };

export function Values() {
  return (
    <DarkSection id="values-heading" eyebrow="Values" heading="How we operate">
      <FeatureCards
        items={values.map((v) => ({ icon: iconMap[v.icon] ?? Award, title: v.title, text: v.description }))}
      />
    </DarkSection>
  );
}
