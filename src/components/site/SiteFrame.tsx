import type { ReactNode } from "react";
import { QuantumMarkDefs } from "@/components/brand/QuantumMark";
import AccessibilityWidget from "@/components/site/AccessibilityWidget";
import QuickActions from "@/components/site/QuickActions";
import FloatingContents from "@/components/site/FloatingContents";
import ScrollReveal from "@/components/site/ScrollReveal";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { whatsappHref } from "@/lib/site-content";

interface SiteFrameProps {
  children: ReactNode;
  sections: { id: string; label: string }[];
}

export default function SiteFrame({ children, sections }: SiteFrameProps) {
  return (
    <div className="quantum-site" dir="rtl" id="top">
      <QuantumMarkDefs />
      <a className="skip-link" href="#main-content">דילוג לתוכן הראשי</a>
      <SiteHeader />
      <FloatingContents sections={sections} />
      <main id="main-content" tabIndex={-1}>
        <ScrollReveal>{children}</ScrollReveal>
      </main>
      <a
        aria-label="שליחת הודעה לקוואנטום ב־WhatsApp"
        className="floating-whatsapp"
        href={whatsappHref}
        rel="noopener noreferrer"
        target="_blank"
        title="שליחת הודעה לקוואנטום ב־WhatsApp"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" aria-hidden="true" decoding="async" height={26} src="/brand/whatsapp.svg" width={26} />
      </a>
      <QuickActions />
      <AccessibilityWidget />
      <SiteFooter />
    </div>
  );
}

