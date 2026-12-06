import { DarkShell } from "@/components/DarkShell";

// /locations and every city page use the dark design.
export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <DarkShell>{children}</DarkShell>;
}
