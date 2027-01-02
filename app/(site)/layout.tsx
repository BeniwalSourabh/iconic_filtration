import { ConceptBShell } from "@/components/v2/concept-b-shell";
import "@/styles/concept-b.css";
import "@/styles/ocean.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <ConceptBShell>{children}</ConceptBShell>;
}
