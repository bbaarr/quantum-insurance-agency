import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { accessibilityDocument } from "@/lib/legal-documents";

export const metadata: Metadata = {
  title: "הצהרת נגישות | קוואנטום",
  description: "הצהרת הנגישות של קוואנטום סוכנות לביטוח — התאמות נגישות, דרכי פנייה ופרטי רכז הנגישות.",
};

export default function AccessibilityPage() {
  return <LegalDocumentPage document={accessibilityDocument} />;
}
