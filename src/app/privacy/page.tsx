import type { Metadata } from "next";
import RawPage from "@/components/site/RawPage";
import { privacyHtml } from "@/lib/baseline-documents";

export const metadata: Metadata = {
  title: "מדיניות פרטיות | קוואנטום",
  description: "מדיניות פרטיות והגנת מידע אישי של קוואנטום סוכנות לביטוח.",
};

const sections = [
  { id: "legal-intro", label: "עמוד" },
  { id: "legal-content", label: "תוכן" },
];

export default function Page() {
  return <RawPage html={privacyHtml} sections={sections} />;
}
