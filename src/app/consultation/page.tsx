import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import BrandMotif from "@/components/brand/BrandMotif";
import QuantumMark from "@/components/brand/QuantumMark";
import EnquiryEmailForm from "@/components/contact/EnquiryEmailForm";
import SiteFrame from "@/components/site/SiteFrame";
import {
  contactEmail,
  officePhone,
  officePhoneHref,
  orderedServicePages,
  whatsappDisplay,
  whatsappHref,
} from "@/lib/site-content";
import "./consultation.css";

export const metadata: Metadata = {
  title: "מתייעצים עם QUANTUM | קוואנטום",
  description: "פגישת היכרות עם קוואנטום — נבין יחד מה נכון לבדוק.",
};

const sections = [
  { id: "overview", label: "מתייעצים עם QUANTUM" },
  { id: "consultation-form", label: "שליחת שאלה" },
];

// The way a question travels, in the site's own words.
const steps = [
  { title: "כותבים לנו", text: "יש נושא פיננסי, פנסיוני או ביטוחי שתרצו לברר? כתבו את השאלה בקצרה." },
  { title: "חוזרים אליכם", text: "נחזור אליכם בפרטים שמסרתם." },
  { title: "נפגשים להיכרות", text: "פגישת היכרות — נבין יחד מה נכון לבדוק." },
];

interface ConsultationPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ConsultationPage({ searchParams }: ConsultationPageProps) {
  const { service } = await searchParams;
  const serviceSlug = typeof service === "string" ? service : undefined;

  return (
    <SiteFrame sections={sections}>
      <section className="consult" id="overview">
        <div className="consult-grid">
          {/* Dark side: the invitation and how it works. */}
          <div className="consult-panel">
            <BrandMotif className="consult-motif" data-parallax="8" surface="ink" />
            <div className="consult-panel-inner">
              <nav aria-label="מיקום בעמוד" className="consult-breadcrumb">
                <Link href="/">עמוד הבית</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">מתייעצים עם QUANTUM</span>
              </nav>
              <p className="consult-kicker">שיחה מתחילה בשאלה</p>
              <h1>
                מתייעצים עם
                <span className="consult-brand">QUANTUM</span>
              </h1>

              <ol className="consult-steps">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span aria-hidden="true" className="consult-step-dot">{index + 1}</span>
                    <div>
                      <h2>{step.title}</h2>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="consult-topics">
                <p className="consult-topics-title">על מה תרצו להתייעץ?</p>
                <ul>
                  {orderedServicePages.map((item) => (
                    <li key={item.slug}>
                      <Link
                        aria-current={item.slug === serviceSlug ? "true" : undefined}
                        className="consult-topic"
                        href={`/consultation?service=${item.slug}#consultation-form`}
                      >
                        {item.navTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <QuantumMark className="consult-mark" tone="light" />
          </div>

          {/* Light side: the question itself. */}
          <div className="consult-form-side" id="consultation-form">
            <div className="consult-form-card">
              <p className="consult-form-kicker">מה כדאי לציין?</p>
              <h2>כמה מילים שיעזרו לנו להבין.</h2>
              <p className="consult-form-note">
                אפשר לבחור את תחום הפנייה ולכתוב את השאלה בקצרה. אין לצרף מסמכים או מידע רפואי, פיננסי או מזהה רגיש.
              </p>
              <EnquiryEmailForm defaultService={serviceSlug} key={serviceSlug ?? "none"} />
            </div>

            <ul aria-label="דרכים נוספות לפנות אלינו" className="consult-direct">
              <li>
                <a href={`tel:${officePhoneHref}`}>
                  <Phone aria-hidden="true" size={18} strokeWidth={1.8} />
                  <span>טלפון</span>
                  <bdi dir="ltr">{officePhone}</bdi>
                </a>
              </li>
              <li>
                <a href={whatsappHref} rel="noopener noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" size={18} strokeWidth={1.8} />
                  <span>וואטסאפ</span>
                  <bdi dir="ltr">{whatsappDisplay}</bdi>
                </a>
              </li>
              <li>
                <a href={`mailto:${contactEmail}`}>
                  <Mail aria-hidden="true" size={18} strokeWidth={1.8} />
                  <span>דוא״ל</span>
                  <bdi dir="ltr">{contactEmail}</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
