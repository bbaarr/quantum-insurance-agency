import type { Metadata } from "next";
import RawPage from "@/components/site/RawPage";
import { accessibilityHtml } from "@/lib/baseline-documents";

export const metadata: Metadata = {
  title: "הצהרת נגישות | קוואנטום",
  description: "הצהרת הנגישות של קוואנטום סוכנות לביטוח — התאמות נגישות, דרכי פנייה ופרטי רכז הנגישות.",
};

const sections = [
  { id: "legal-intro", label: "הצהרת נגישות" },
  { id: "legal-content", label: "פרטי הנגישות" },
];

export default function AccessibilityPage() {
  return <RawPage html={accessibilityHtml} sections={sections} />;
}
