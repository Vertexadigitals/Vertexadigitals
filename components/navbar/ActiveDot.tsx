import { cn } from "@/lib/utils";

/** Small dot under the current section's nav item. */
export function ActiveDot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-black transition-transform duration-300 dark:bg-white",
        active ? "scale-100" : "scale-0"
      )}
    />
  );
}
