"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Accessibility, RotateCcw } from "lucide-react";

type Setting = "contrast" | "text" | "links" | "motion";

const SETTINGS: { key: Setting; label: string; attribute: string }[] = [
  { key: "contrast", label: "ניגודיות גבוהה", attribute: "data-a11y-contrast" },
  { key: "text", label: "הגדלת טקסט", attribute: "data-a11y-text" },
  { key: "links", label: "הדגשת קישורים בקו תחתון", attribute: "data-a11y-links" },
  { key: "motion", label: "צמצום תנועה ואנימציות", attribute: "data-a11y-motion" },
];

const STORAGE_KEY = "quantum-a11y";

type Preferences = Record<Setting, boolean>;

const empty: Preferences = { contrast: false, text: false, links: false, motion: false };

function apply(preferences: Preferences) {
  const root = document.documentElement;
  for (const setting of SETTINGS) {
    if (preferences[setting.key]) root.setAttribute(setting.attribute, "true");
    else root.removeAttribute(setting.attribute);
  }
}

/** The floating accessibility panel from the baseline site. */
export default function AccessibilityWidget() {
  const [preferences, setPreferences] = useState<Preferences>(empty);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = { ...empty, ...(JSON.parse(stored) as Partial<Preferences>) };
        setPreferences(parsed);
        apply(parsed);
      }
    } catch {
      /* storage unavailable — preferences simply don't persist */
    }
  }, []);

  const update = (next: Preferences) => {
    setPreferences(next);
    apply(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const toggle = (key: Setting) => update({ ...preferences, [key]: !preferences[key] });
  const reset = () => update(empty);

  return (
    <details className="accessibility-widget">
      <summary aria-label="פתיחת אפשרויות נגישות" className="accessibility-trigger" title="אפשרויות נגישות">
        <Accessibility aria-hidden="true" size={21} strokeWidth={1.7} />
      </summary>
      <section aria-labelledby="accessibility-title" className="accessibility-panel" dir="rtl">
        <h2 id="accessibility-title">אפשרויות נגישות</h2>
        <p>בחרו התאמות לתצוגה. ההעדפות נשמרות במכשיר הזה בלבד.</p>
        <div className="accessibility-options">
          {SETTINGS.map((setting) => (
            <button
              aria-pressed={preferences[setting.key]}
              className="accessibility-setting"
              key={setting.key}
              onClick={() => toggle(setting.key)}
              type="button"
            >
              <span aria-hidden="true" className="accessibility-check" />
              {setting.label}
            </button>
          ))}
        </div>
        <p className="accessibility-keyboard-help">
          לניווט במקלדת: Tab למעבר קדימה, Shift+Tab אחורה, Enter או רווח להפעלה, ו־Esc לסגירת תפריטים.
        </p>
        <div className="accessibility-panel-actions">
          <button className="accessibility-reset" onClick={reset} type="button">
            <RotateCcw aria-hidden="true" size={15} strokeWidth={2} /> איפוס
          </button>
          <Link href="/accessibility">הצהרת נגישות</Link>
        </div>
      </section>
    </details>
  );
}

