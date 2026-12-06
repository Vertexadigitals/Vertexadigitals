"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Briefcase, Zap, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { resourcesNavLinks } from "@/lib/resources-content";
import {
  menuDescription,
  menuIcon,
  menuItem,
  menuTitle,
} from "@/components/navbar/menu-styles";

type ResourcesDropdownProps = {
  onNavigate: () => void;
};

const details: Record<string, { icon: LucideIcon; description: string }> = {
  "/resources/blogs": { icon: BookOpen, description: "Guides on SEO, web and growth marketing" },
  "/resources/case-studies": { icon: Briefcase, description: "How we approach client problems" },
};

export function ResourcesDropdown({ onNavigate }: ResourcesDropdownProps) {
  const links = [
    ...resourcesNavLinks.map((link) => ({ ...link, ...(details[link.href] ?? { icon: BookOpen, description: "" }) })),
    { label: "Free Website Audit", href: "/audit", icon: Zap, description: "Speed, SEO & Core Web Vitals report" },
  ];

  return (
    <ul className="flex w-88 flex-col gap-1 p-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} role="menuitem" onClick={onNavigate} className={menuItem}>
            <span className={menuIcon}>
              <link.icon className="size-4" aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className={cn(menuTitle, "block")}>{link.label}</span>
              {link.description && <span className={cn(menuDescription, "block")}>{link.description}</span>}
            </span>
            <ArrowUpRight
              className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
