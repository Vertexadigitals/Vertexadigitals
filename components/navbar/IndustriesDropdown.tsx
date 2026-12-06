"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Cloud,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Scale,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { industries } from "@/lib/industries-content";
import { menuFooterLink, menuIcon, menuItem, menuTitle } from "@/components/navbar/menu-styles";

const iconMap: Record<string, LucideIcon> = {
  Cloud,
  ShoppingCart,
  HeartPulse,
  Landmark,
  Building2,
  Home,
  Scale,
  GraduationCap,
};

type IndustriesDropdownProps = {
  onNavigate: () => void;
};

export function IndustriesDropdown({ onNavigate }: IndustriesDropdownProps) {
  return (
    <div className="w-136 p-1">
      <div className="grid grid-cols-2 gap-1">
        {industries.map((industry) => {
          const Icon = iconMap[industry.icon] ?? Cloud;
          return (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              role="menuitem"
              onClick={onNavigate}
              className={menuItem}
            >
              <span className={menuIcon}>
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className={cn(menuTitle, "flex-1")}>{industry.name}</span>
              <ArrowUpRight
                className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>

      <div className="mt-2 flex justify-end border-t border-neutral-200 pt-2 dark:border-white/10">
        <Link href="/industries" role="menuitem" onClick={onNavigate} className={menuFooterLink}>
          View all industries
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
