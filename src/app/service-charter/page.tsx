import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { charterDocument } from "@/lib/legal-documents";

export const metadata: Metadata = {
  title: "אמנת השירות ללקוחות | קוואנטום",
  description: "אמנת השירות של קוואנטום סוכנות לביטוח.",
};

export default function Page() {
  return <LegalDocumentPage document={charterDocument} />;
}
