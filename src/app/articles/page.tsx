import type { Metadata } from "next";
import RawPage from "@/components/site/RawPage";
import { articlesHtml } from "@/lib/baseline-documents";

export const metadata: Metadata = {
  title: "מאמרים פיננסיים וביטוחיים | קוואנטום",
  description: "מאמרים ונושאים פיננסיים וביטוחיים מבית קוואנטום.",
};

const sections = [
  { id: "articles", label: "עמוד" },
  { id: "articles", label: "תוכן" },
];

export default function Page() {
  return <RawPage html={articlesHtml} sections={sections} />;
}
