// Pages that use the dark design. The navbar, footer and quote section
// switch to their dark variants on these routes. Add a route here as each
// part of the site moves to the new design.
const DARK_PREFIXES = ["/audit", "/services", "/industries", "/locations", "/about", "/resources", "/contact", "/privacy", "/terms"];

export function isDarkPath(pathname: string): boolean {
  return pathname === "/" || DARK_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
