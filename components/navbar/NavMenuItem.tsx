"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { useHoverDelay } from "@/hooks/useHoverDelay";
import { ActiveDot } from "@/components/navbar/ActiveDot";

type NavMenuItemProps = {
  label: string;
  isActive: boolean;
  panelClassName?: string;
  children: (close: () => void) => React.ReactNode;
};

// Generic desktop dropdown trigger + panel used by Services, Industries,
// Locations, and Resources. Handles delayed open/close (so crossing the
// gap between trigger and panel doesn't collapse it), outside-click,
// Escape, and basic Arrow Up/Down cycling between menuitems inside the
// panel — the specific panel content (cascading mega menu vs. flat grid)
// is supplied by the caller via the render-prop `children`.
export function NavMenuItem({
  label,
  isActive,
  panelClassName,
  children,
}: NavMenuItemProps) {
  const { open, handleOpen, handleClose, closeImmediately } =
    useHoverDelay(150);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeImmediately();
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeImmediately();
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeImmediately]);

  function onTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      handleOpen();
      requestAnimationFrame(() => {
        const firstItem = containerRef.current?.querySelector<HTMLElement>(
          '[role="menuitem"]'
        );
        firstItem?.focus();
      });
    }
  }

  function onPanelKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]'
      ) ?? []
    );
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = items[currentIndex + 1] ?? items[0];
      next?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev = items[currentIndex - 1] ?? items[items.length - 1];
      prev?.focus();
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? closeImmediately() : handleOpen())}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onKeyDown={onTriggerKeyDown}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "relative flex items-center gap-1 py-2 text-sm font-medium transition-colors",
          isActive || open
            ? "text-black dark:text-white"
            : "text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white"
        )}
      >
        {label}
        <ChevronDown
          className={cn(
            "size-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
        <ActiveDot active={isActive} />
      </button>

      <AnimatePresence>
        {open && (
          // pt-3 (padding, not margin) keeps the gap to the trigger inside
          // this element's hoverable box, so the cursor never crosses dead
          // space between the trigger and the panel below.
          <motion.div
            role="menu"
            aria-label={label}
            onMouseEnter={handleOpen}
            onMouseLeave={handleClose}
            onKeyDown={onPanelKeyDown}
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-full z-50 pt-5",
              panelClassName
            )}
          >
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] dark:border-white/10 dark:bg-neutral-950 dark:shadow-[0_30px_80px_-10px_rgba(0,0,0,0.9)]">
              {/* Hairline highlight along the top edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-black/15 to-transparent dark:via-white/30"
              />
              {children(closeImmediately)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
