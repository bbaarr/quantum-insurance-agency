"use client";

import { useEffect, useState } from "react";

interface LegalTocProps {
  items: { id: string; title: string }[];
}

/** Sticky list of the document's sections; the one being read is highlighted. */
export default function LegalToc({ items }: LegalTocProps) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="תוכן המסמך" className="legal-toc">
      <p className="legal-toc-label">בעמוד הזה</p>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              aria-current={active === item.id ? "location" : undefined}
              className={active === item.id ? "is-active" : undefined}
              href={`#${item.id}`}
            >
              <span aria-hidden="true" className="legal-toc-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
