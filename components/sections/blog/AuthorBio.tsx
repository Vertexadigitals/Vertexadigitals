import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

export function AuthorBio() {
  return (
    <div className="my-12 flex flex-col gap-6 rounded-[2rem] border border-white/12 bg-white/3 p-8 sm:flex-row">
      <Image src={siteConfig.logo.src} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full" />
      <div>
        <p className="text-xs tracking-[0.22em] text-neutral-500 uppercase">
          Written by{" "}
          <Link href="/" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            Vertexa Marketing
          </Link>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          Vertexa Marketing is a senior-led digital agency serving ambitious
          brands across the US, UK, EU, and Australia — web development, SEO,
          performance marketing, branding, and content, handled by founders,
          not account managers. This article reflects the same thinking we
          bring to client work.
        </p>
        <Link href="/contact" className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-white">
          <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">Work with us</span>
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
