import { DarkShell } from "@/components/DarkShell";

// /resources, the blog (index and posts) and case studies use the dark design.
export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return <DarkShell>{children}</DarkShell>;
}
