"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Eyebrow, Reveal, revealUp, stagger } from "@/components/home/primitives";
import { homepageFaqs } from "@/lib/faq-data";
import { siteConfig } from "@/lib/site-config";

export function HomepageFAQ() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="relative px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <Eyebrow>Frequently Asked</Eyebrow>
          <h2
            id="faq-heading"
            className="mt-6 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Frequently asked questions
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-14"
        >
          <Accordion className="gap-3">
            {homepageFaqs.map((faq, index) => (
              <motion.div key={faq.question} variants={revealUp}>
                <AccordionItem
                  value={`faq-${index}`}
                  className="rounded-[1.75rem] border border-white/12 bg-white/2 px-6 transition-colors duration-300 not-last:border-b not-last:border-white/12 hover:border-white/30 data-open:border-white/40 data-open:bg-white/5 sm:px-8"
                >
                  <AccordionTrigger className="items-center gap-6 py-6 text-base font-light text-white hover:text-white focus-visible:ring-white focus-visible:ring-offset-black sm:text-lg **:data-[slot=accordion-trigger-icon]:hidden">
                    {faq.question}
                    <span className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-full border border-white/25 transition-all duration-500 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:border-white group-aria-expanded/accordion-trigger:bg-white group-aria-expanded/accordion-trigger:text-black">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <p className="max-w-3xl text-sm leading-relaxed text-neutral-400 sm:text-base">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-neutral-400">
            Still have a question?{" "}
            <Link
              href={siteConfig.cta.href}
              className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              Talk to a founder
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
