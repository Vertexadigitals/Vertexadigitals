"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MobileNav } from "@/components/navbar/MobileNav";

/** Hamburger + slide-in sheet used below the desktop breakpoint. */
export function MobileMenu({
  open,
  onOpenChange,
  dark,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dark: boolean;
  className?: string;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn("size-11 rounded-full lg:hidden dark:text-white dark:hover:bg-white/10", className)}
            aria-label="Open menu"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className={cn(
          "flex w-full flex-col sm:max-w-sm",
          // The sheet renders in a portal outside the header, so it
          // needs its own `dark` scope.
          dark && "dark border-white/10 bg-neutral-950 text-white"
        )}
      >
        <SheetHeader>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Link href="/" aria-label={siteConfig.name} className="flex w-fit items-center">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={40}
              height={40}
              className="size-10 rounded-full"
            />
          </Link>
        </SheetHeader>

        <MobileNav />
      </SheetContent>
    </Sheet>
  );
}
