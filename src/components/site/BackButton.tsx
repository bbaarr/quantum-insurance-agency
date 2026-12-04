"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import "./back-button.css";

/**
 * A small floating button that always returns to the home page.
 * Shown on every page except the home page itself.
 */
export default function BackButton() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <Link
      aria-label="חזרה לעמוד הבית"
      className="floating-back is-visible"
      href="/"
      title="חזרה לעמוד הבית"
    >
      <ArrowRight aria-hidden="true" size={18} strokeWidth={1.9} />
      <span>חזרה</span>
    </Link>
  );
}
