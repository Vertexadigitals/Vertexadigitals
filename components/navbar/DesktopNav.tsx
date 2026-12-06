"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { ActiveDot } from "@/components/navbar/ActiveDot";
import { NavMenuItem } from "@/components/navbar/NavMenuItem";
import { ServicesMegaMenu } from "@/components/navbar/ServicesMegaMenu";
import { IndustriesDropdown } from "@/components/navbar/IndustriesDropdown";
import { LocationsDropdown } from "@/components/navbar/LocationsDropdown";
import { ResourcesDropdown } from "@/components/navbar/ResourcesDropdown";

function NavLinkItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative block py-2 text-sm font-medium transition-colors",
        active
          ? "text-black dark:text-white"
          : "text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white"
      )}
    >
      {label}
      <ActiveDot active={active} />
    </Link>
  );
}

// Desktop links. A soft pill glides behind whichever item the pointer
// is over (shared layoutId), giving the menu a single moving highlight.
export function DesktopNav() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);

  const items: { key: string; node: React.ReactNode }[] = [
    { key: "home", node: <NavLinkItem href="/" label="Home" active={pathname === "/"} /> },
    { key: "about", node: <NavLinkItem href="/about" label="About" active={pathname === "/about"} /> },
    {
      key: "services",
      node: (
        <NavMenuItem label="Services" isActive={pathname.startsWith("/services")} panelClassName="left-1/2 -translate-x-1/2">
          {(close) => <ServicesMegaMenu onNavigate={close} />}
        </NavMenuItem>
      ),
    },
    {
      key: "industries",
      node: (
        <NavMenuItem label="Industries" isActive={pathname.startsWith("/industries")} panelClassName="left-1/2 -translate-x-1/2">
          {(close) => <IndustriesDropdown onNavigate={close} />}
        </NavMenuItem>
      ),
    },
    {
      key: "locations",
      node: (
        <NavMenuItem label="Locations" isActive={pathname.startsWith("/locations")} panelClassName="left-1/2 -translate-x-1/2">
          {(close) => <LocationsDropdown onNavigate={close} />}
        </NavMenuItem>
      ),
    },
    {
      key: "resources",
      node: (
        <NavMenuItem label="Resources" isActive={pathname.startsWith("/resources")} panelClassName="right-0">
          {(close) => <ResourcesDropdown onNavigate={close} />}
        </NavMenuItem>
      ),
    },
  ];

  return (
    <nav
      aria-label="Primary"
      onMouseLeave={() => setHovered(null)}
      className="hidden items-center lg:flex"
    >
      {items.map((item) => (
        <div
          key={item.key}
          onMouseEnter={() => setHovered(item.key)}
          className="relative isolate px-3.5 xl:px-4"
        >
          {hovered === item.key && (
            <motion.span
              layoutId="nav-hover-pill"
              aria-hidden="true"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="absolute inset-x-0 inset-y-0.5 -z-10 rounded-full bg-black/5 dark:bg-white/10"
            />
          )}
          {item.node}
        </div>
      ))}
    </nav>
  );
}
