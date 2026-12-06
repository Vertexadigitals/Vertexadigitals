// Shared classes for the desktop dropdown panels (light pages and the
// dark home page alike).

export const menuFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white";

/** A row/card link inside a dropdown. Use with `group`. */
export const menuItem = `group flex items-center gap-3 rounded-2xl p-3 transition-colors duration-200 hover:bg-neutral-100 dark:hover:bg-white/6 ${menuFocus}`;

/** Square icon tile that inverts when its row is hovered. */
export const menuIcon =
  "flex size-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700 transition-colors duration-200 group-hover:border-black group-hover:bg-black group-hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-black";

export const menuTitle = "text-sm font-medium text-neutral-900 dark:text-white";
export const menuDescription = "text-xs leading-relaxed text-neutral-500 dark:text-neutral-400";

/** "View all …" footer link. */
export const menuFooterLink = `group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 dark:text-white dark:hover:bg-white/8 ${menuFocus}`;
