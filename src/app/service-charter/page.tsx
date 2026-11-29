import type { Metadata } from "next";
import RawPage from "@/components/site/RawPage";
import { charterHtml } from "@/lib/baseline-documents";

export const metadata: Metadata = {
  title: "אמנת השירות ללקוחות | קוואנטום",
  description: "אמנת השירות של קוואנטום סוכנות לביטוח.",
};

const sections = [
  { id: "legal-intro", label: "עמוד" },
  { id: "legal-content", label: "תוכן" },
];

export default function Page() {
  return <RawPage html={charterHtml} sections={sections} />;
}
