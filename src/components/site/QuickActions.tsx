"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, House, Phone } from "lucide-react";
import { officePhone, officePhoneHref, whatsappHref } from "@/lib/site-content";
import "./quick-actions.css";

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
 * Desktop: round "back" and "home" buttons beside the WhatsApp button.
 * Phones: one bar along the bottom with back, home, call, WhatsApp and
 * "leave details", so the main actions are always one tap away.
 */
export default function QuickActions() {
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
  const showLeadButton = pathname !== "/contact";
  const goBack = () => router.back();

  return (
    <>
      <div className="floating-nav">
        {canGoBack ? (
          <button aria-label="חזרה לעמוד הקודם" className="floating-nav-button" onClick={goBack} title="חזרה לעמוד הקודם" type="button">
            <ArrowRight aria-hidden="true" size={20} strokeWidth={1.9} />
          </button>
        ) : null}
        {showHome ? (
          <Link aria-label="לעמוד הבית" className="floating-nav-button" href="/" title="לעמוד הבית">
            <House aria-hidden="true" size={20} strokeWidth={1.9} />
          </Link>
        ) : null}
      </div>

      <nav aria-label="פעולות מהירות" className="mobile-bar">
        {canGoBack ? (
          <button aria-label="חזרה לעמוד הקודם" className="mobile-bar-icon" onClick={goBack} type="button">
            <ArrowRight aria-hidden="true" size={20} strokeWidth={1.9} />
          </button>
        ) : null}
        {showHome ? (
          <Link aria-label="לעמוד הבית" className="mobile-bar-icon" href="/">
            <House aria-hidden="true" size={20} strokeWidth={1.9} />
          </Link>
        ) : null}
        <a aria-label={`התקשרות ל־${officePhone}`} className="mobile-bar-icon" href={`tel:${officePhoneHref}`}>
          <Phone aria-hidden="true" size={19} strokeWidth={1.9} />
        </a>
        <a
          aria-label="שליחת הודעה ב־WhatsApp"
          className="mobile-bar-icon mobile-bar-whatsapp"
          href={whatsappHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" aria-hidden="true" height={22} src="/brand/whatsapp.svg" width={22} />
        </a>
        {showLeadButton ? (
          <Link className="mobile-bar-primary" href="/contact">
            השארת פרטים
          </Link>
        ) : null}
      </nav>
    </>
  );
}
