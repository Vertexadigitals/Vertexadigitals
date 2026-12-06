"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Palette,
  PenTool,
  Search,
  Smartphone,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { getSubServicesByParent } from "@/lib/sub-services-content";
import {
  menuDescription,
  menuFocus,
  menuFooterLink,
  menuTitle,
} from "@/components/navbar/menu-styles";

const serviceIcons: Record<string, LucideIcon> = {
  "/services/web-development": Code2,
  "/services/mobile-app-development": Smartphone,
  "/services/seo": Search,
  "/services/performance-marketing": TrendingUp,
  "/services/branding-design": Palette,
  "/services/content-social-media": PenTool,
};

/**
 * Short line for a sub-service: the second sentence of its meta
 * description, which lists what it covers ("Themes, Hydrogen
 * storefronts, and Shopify Plus."). Falls back to the first sentence.
 */
function summary(description: string) {
  const sentences = description.split(/(?<=\.)\s+/);
  return sentences[1] ?? sentences[0];
}

type ServicesMegaMenuProps = {
  onNavigate: () => void;
};

// Three columns: the six services (hover to preview), the hovered
// service's sub-services, and a free-audit feature card.
export function ServicesMegaMenu({ onNavigate }: ServicesMegaMenuProps) {
  const services = siteConfig.services;
  const [activeHref, setActiveHref] = useState(services[0].href);
  const switchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (switchTimeoutRef.current) clearTimeout(switchTimeoutRef.current);
    };
  }, []);

  // Short delay so sweeping the pointer diagonally toward the
  // sub-services doesn't switch the preview on the way.
  function scheduleSwitch(href: string) {
    if (switchTimeoutRef.current) clearTimeout(switchTimeoutRef.current);
    switchTimeoutRef.current = setTimeout(() => setActiveHref(href), 140);
  }

  function cancelPendingSwitch() {
    if (switchTimeoutRef.current) {
      clearTimeout(switchTimeoutRef.current);
      switchTimeoutRef.current = null;
    }
  }

  const activeService =
    services.find((service) => service.href === activeHref) ?? services[0];
  const activeParentSlug = activeService.href.replace("/services/", "");
  const subServices = getSubServicesByParent(activeParentSlug);

  return (
    <div className="grid w-4xl grid-cols-[15.5rem_1fr_12rem] gap-3">
      {/* Services */}
      <ul className="flex flex-col gap-1 rounded-2xl bg-neutral-50 p-2 dark:bg-white/4">
        {services.map((service) => {
          const isActive = service.href === activeHref;
          const Icon = serviceIcons[service.href] ?? Code2;
          return (
            <li key={service.href} className="relative">
              {isActive && (
                <motion.span
                  layoutId="services-menu-active"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 450, damping: 36 }}
                  className="absolute inset-0 rounded-xl bg-black dark:bg-white"
                />
              )}
              <Link
                href={service.href}
                role="menuitem"
                onMouseEnter={() => scheduleSwitch(service.href)}
                onFocus={() => scheduleSwitch(service.href)}
                onClick={onNavigate}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200",
                  menuFocus,
                  isActive
                    ? "text-white dark:text-black"
                    : "text-neutral-700 hover:text-black dark:text-neutral-300 dark:hover:text-white"
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {service.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Sub-services of the active service */}
      <div onMouseEnter={cancelPendingSwitch} className="flex flex-col px-3 py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeParentSlug}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex flex-1 flex-col"
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-3 dark:border-white/10">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
                  {activeService.name}
                </p>
                <p className={cn(menuDescription, "mt-1 line-clamp-2")}>
                  {activeService.description}
                </p>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1">
              {subServices.map((subService) => (
                <Link
                  key={subService.slug}
                  href={`/services/${subService.parentSlug}/${subService.slug}`}
                  role="menuitem"
                  onClick={onNavigate}
                  className={cn(
                    "group block rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-neutral-100 dark:hover:bg-white/6",
                    menuFocus
                  )}
                >
                  <span className={cn(menuTitle, "flex items-center justify-between gap-2")}>
                    {subService.hero.eyebrow}
                    <ArrowUpRight
                      className="size-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </span>
                  <span className={cn(menuDescription, "mt-0.5 line-clamp-2")}>
                    {summary(subService.meta.description)}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-1 pt-3">
              <Link href={activeService.href} role="menuitem" onClick={onNavigate} className={menuFooterLink}>
                Explore
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link href="/services" role="menuitem" onClick={onNavigate} className={menuFooterLink}>
                All services
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Feature card */}
      <Link
        href="/audit"
        role="menuitem"
        onClick={onNavigate}
        className={cn(
          "group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-black p-5 text-white dark:border dark:border-white/10 dark:bg-white/4",
          menuFocus
        )}
      >
        <span
          aria-hidden="true"
          className="absolute -top-10 -right-10 size-32 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-150"
        />
        <span className="relative flex size-10 items-center justify-center rounded-xl bg-white text-black">
          <Zap className="size-4" aria-hidden="true" />
        </span>
        <span className="relative mt-6">
          <span className="block text-base font-medium">Free website audit</span>
          <span className="mt-1.5 block text-xs leading-relaxed text-neutral-400">
            Speed, SEO and Core Web Vitals checked in one free report.
          </span>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
            Run the audit
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </div>
  );
}
