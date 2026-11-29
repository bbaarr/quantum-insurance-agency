import type { Metadata } from "next";
import RawPage from "@/components/site/RawPage";
import { consultationHtml } from "@/lib/baseline-documents";

export const metadata: Metadata = {
  title: "מתייעצים עם QUANTUM | קוואנטום",
  description: "פגישת היכרות עם קוואנטום — נבין יחד מה נכון לבדוק.",
};

const sections = [
  { id: "overview", label: "עמוד" },
  { id: "next-step", label: "תוכן" },
];

export default function Page() {
  return <RawPage html={consultationHtml} sections={sections} />;
}
