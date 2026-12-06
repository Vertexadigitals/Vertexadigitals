import {
  Code2,
  Palette,
  PenTool,
  Search,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/** Icon for each of the six services, keyed by service slug. */
export const serviceIconsBySlug: Record<string, LucideIcon> = {
  "web-development": Code2,
  "mobile-app-development": Smartphone,
  seo: Search,
  "performance-marketing": TrendingUp,
  "branding-design": Palette,
  "content-social-media": PenTool,
};

export function serviceIcon(slug: string): LucideIcon {
  return serviceIconsBySlug[slug] ?? Code2;
}
