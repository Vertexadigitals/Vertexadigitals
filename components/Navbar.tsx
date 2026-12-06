"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { isDarkPath } from "@/lib/theme";
import { DesktopNav } from "@/components/navbar/DesktopNav";
import { MobileMenu } from "@/components/navbar/MobileMenu";

const outlinePill =
  "inline-flex items-center rounded-full border border-neutral-900 px-5 py-2 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white dark:border-white/80 dark:text-white dark:hover:bg-white dark:hover:text-black";

// Full-width bar: round logo with a spaced-caps name, links with a
// gliding hover highlight and dropdowns, two outlined pill buttons.
// Transparent at the top of the page, frosted with a hairline once
// scrolled. On dark-design pages (`isDark`, see lib/theme.ts) the `dark` class switches it —
// and its dropdowns and mobile sheet — to the dark palette.
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const isDark = isDarkPath(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-500",
        isDark && "dark",
        scrolled
          ? "border-neutral-200 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-black/70"
          : "border-transparent bg-white dark:bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:h-24 lg:px-8">
        <Link href="/" aria-label={siteConfig.name} className="group flex shrink-0 items-center gap-3.5">
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={48}
            height={48}
            priority
            className="size-11 rounded-full transition-transform duration-700 group-hover:rotate-360 lg:size-12"
          />
          {/* Stacked wordmark: VERTEXA over a smaller, wider-spaced MARKETING
              so both lines finish at about the same width. */}
          <span className="hidden flex-col leading-none uppercase sm:flex">
            <span className="text-lg font-semibold tracking-[0.26em] text-neutral-900 dark:text-white">
              Vertexa
            </span>
            <span className="mt-1.5 text-[10px] font-medium tracking-[0.5em] text-neutral-500 dark:text-neutral-400">
              Marketing
            </span>
          </span>
        </Link>

        <DesktopNav />

        <div className="flex shrink-0 items-center gap-3">
          <Link href="/audit" className={cn(outlinePill, "hidden lg:inline-flex")}>
            Free Audit
          </Link>
          <Link href={siteConfig.cta.href} className={cn(outlinePill, "hidden sm:inline-flex")}>
            {siteConfig.cta.label}
          </Link>
          <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} dark={isDark} />
        </div>
      </div>
    </header>
  );
}
