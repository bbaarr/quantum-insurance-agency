import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { privacyDocument } from "@/lib/legal-documents";

export const metadata: Metadata = {
  title: "מדיניות פרטיות | קוואנטום",
  description: "מדיניות פרטיות והגנת מידע אישי של קוואנטום סוכנות לביטוח.",
};

export default function Page() {
  return <LegalDocumentPage document={privacyDocument} />;
}
