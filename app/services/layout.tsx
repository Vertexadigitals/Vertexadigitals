import { DarkShell } from "@/components/DarkShell";

// Every /services page (overview, the six services and their sub-services)
// uses the dark design.
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <DarkShell>{children}</DarkShell>;
}
