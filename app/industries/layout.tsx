import { DarkShell } from "@/components/DarkShell";

// /industries and every industry page use the dark design.
export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return <DarkShell>{children}</DarkShell>;
}
