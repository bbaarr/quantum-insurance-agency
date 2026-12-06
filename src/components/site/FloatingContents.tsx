"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./contents-group.css";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { officePhone, officePhoneHref, orderedServicePages, siteRoutes, whatsappHref } from "@/lib/site-content";
import { subpagesFor } from "@/lib/subpages";

/**
 * The menu follows the requested order: About, then the six areas in the same
 * order as the home page, then every other page.
 */
interface MenuRoute {
  href: string;
  label: string;
  /** Pages shown when this entry is opened (an area's main page and its subpages). */
  children?: { href: string; label: string }[];
}

const serviceRoutes: MenuRoute[] = orderedServicePages.map((service) => {
  const href = `/services/${service.slug}`;
  const subpages = subpagesFor(service.slug);
  if (subpages.length === 0) return { href, label: service.navTitle };
  return {
    href,
    label: service.navTitle,
    children: [
      { href, label: "עמוד ראשי" },
      ...subpages.map((page) => ({ href: `${href}/${page.slug}`, label: page.navTitle })),
    ],
  };
});
const navigationRoutes: MenuRoute[] = [
  { href: "/", label: "עמוד הבית" },
  { href: "/about", label: "אודות" },
  ...serviceRoutes,
  ...siteRoutes.filter((route) => route.href !== "/" && route.href !== "/about" && !route.href.startsWith("/services/")),
];

interface FloatingContentsProps {
  sections: { id: string; label: string }[];
}

export default function FloatingContents({ sections }: FloatingContentsProps) {
  const pathname = usePathname();
  // After jumping to a section from the menu, focus lands on that section, not back on the menu button.
  const sectionTarget = useRef<string | null>(null);
  const finalFocus = () => {
    const id = sectionTarget.current;
    sectionTarget.current = null;
    const target = id ? document.getElementById(id) : null;
    if (!target) return true;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    return target;
  };

  return (
    <Sheet>
      <SheetTrigger render={<Button className="contents-trigger" variant="outline" />}>
        <Menu aria-hidden="true" size={20} strokeWidth={1.7} />
        <span className="sr-only">תפריט</span>
      </SheetTrigger>
      <SheetContent className="contents-panel" closeLabel="סגירת התפריט" data-lenis-prevent="" dir="rtl" finalFocus={finalFocus} side="right">
        <SheetHeader className="contents-header">
          <SheetTitle className="contents-title">תפריט</SheetTitle>
          <SheetDescription className="contents-description">
            מעבר בין תחומי השירות, פרטי הקשר והנושאים שבעמוד.
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="כל עמודי האתר" className="contents-navigation">
          <p className="contents-label">עמודים</p>
          {navigationRoutes.map((route) => {
            if (route.children) {
              const inSection = pathname === route.href || pathname.startsWith(`${route.href}/`);
              return (
                <details className="contents-group" key={route.href} open={inSection}>
                  <summary className={`contents-link contents-group-toggle${inSection ? " is-current" : ""}`}>
                    <span>{route.label}</span>
                    <ChevronDown aria-hidden="true" className="contents-group-chevron" size={18} strokeWidth={1.8} />
                  </summary>
                  <div className="contents-group-items">
                    {route.children.map((child) => (
                      <SheetClose key={child.href} render={
                        <Link
                          aria-current={pathname === child.href ? "page" : undefined}
                          className={`contents-link contents-sublink${pathname === child.href ? " is-current" : ""}`}
                          href={child.href}
                        />
                      }>
                        <span>{child.label}</span>
                        {pathname === child.href ? <span className="current-indicator">כאן</span> : null}
                      </SheetClose>
                    ))}
                  </div>
                </details>
              );
            }
            return (
              <SheetClose key={route.href} render={
                <Link
                  aria-current={pathname === route.href ? "page" : undefined}
                  className={`contents-link${pathname === route.href ? " is-current" : ""}`}
                  href={route.href}
                />
              }>
                <span>{route.label}</span>
                {pathname === route.href ? <span className="current-indicator">כאן</span> : null}
              </SheetClose>
            );
          })}
        </nav>

        {sections.length > 0 ? (
          <nav aria-label="נושאים בעמוד הנוכחי" className="contents-navigation contents-section-navigation">
            <p className="contents-label">בעמוד הזה</p>
            {sections.map((section) => (
              <SheetClose key={section.id} render={
                <Link
                  className="contents-link section-link"
                  href={`${pathname}#${section.id}`}
                  onClick={() => { sectionTarget.current = section.id; }}
                />
              }>
                {section.label}
              </SheetClose>
            ))}
          </nav>
        ) : null}

        <div className="contents-panel-footer">
          <Link className="button button-light" href="/contact">לתיאום פגישה</Link>
          <div className="contents-quick-contact">
            <a className="button contents-quick-button" href={`tel:${officePhoneHref}`}>
              <Phone aria-hidden="true" size={17} strokeWidth={1.8} />
              <bdi dir="ltr">{officePhone}</bdi>
            </a>
            <a className="button contents-quick-button" href={whatsappHref} rel="noopener noreferrer" target="_blank">
              WhatsApp
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

