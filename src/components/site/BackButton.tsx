"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import "./back-button.css";

const STORAGE_KEY = "quantum-nav-trail";

function readTrail(): string[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function writeTrail(trail: string[]) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trail.slice(-30)));
  } catch {
    /* storage unavailable — the button simply stays hidden */
  }
}

/**
 * A small floating "back" button. It only appears once the visitor has moved
 * between pages of this site in the current tab, and returns them to the page
 * they were on before.
 */
export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const trail = readTrail();
    const last = trail[trail.length - 1];
    const previous = trail[trail.length - 2];

    if (last === pathname) {
      // Same page (reload) — nothing changes.
    } else if (previous === pathname) {
      trail.pop(); // the visitor went back
    } else {
      trail.push(pathname);
    }

    writeTrail(trail);
    setVisible(trail.length > 1);
  }, [pathname]);

  return (
    <button
      aria-hidden={!visible}
      aria-label="חזרה לעמוד הקודם"
      className={visible ? "floating-back is-visible" : "floating-back"}
      onClick={() => router.back()}
      tabIndex={visible ? 0 : -1}
      title="חזרה לעמוד הקודם"
      type="button"
    >
      <ArrowRight aria-hidden="true" size={18} strokeWidth={1.9} />
      <span>חזרה</span>
    </button>
  );
}
