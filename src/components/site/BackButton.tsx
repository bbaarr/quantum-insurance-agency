"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, House } from "lucide-react";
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
    /* storage unavailable — the back button simply stays hidden */
  }
}

/**
 * Two small floating buttons beside the WhatsApp button:
 * "back" returns to the page the visitor was on before (shown once they have
 * moved between pages of the site), and "home" always goes to the home page
 * (shown everywhere except the home page).
 */
export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const [canGoBack, setCanGoBack] = useState(false);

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
    setCanGoBack(trail.length > 1);
  }, [pathname]);

  const showHome = pathname !== "/";

  return (
    <div className="floating-nav">
      <button
        aria-hidden={!canGoBack}
        aria-label="חזרה לעמוד הקודם"
        className={canGoBack ? "floating-nav-button is-visible" : "floating-nav-button"}
        onClick={() => router.back()}
        tabIndex={canGoBack ? 0 : -1}
        title="חזרה לעמוד הקודם"
        type="button"
      >
        <ArrowRight aria-hidden="true" size={20} strokeWidth={1.9} />
      </button>
      {showHome ? (
        <Link aria-label="לעמוד הבית" className="floating-nav-button is-visible" href="/" title="לעמוד הבית">
          <House aria-hidden="true" size={20} strokeWidth={1.9} />
        </Link>
      ) : null}
    </div>
  );
}
