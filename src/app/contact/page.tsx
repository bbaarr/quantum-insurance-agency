import type { Metadata } from "next";
import Link from "next/link";
import BrandMotif from "@/components/brand/BrandMotif";
import EnquiryEmailForm from "@/components/contact/EnquiryEmailForm";
import SiteFrame from "@/components/site/SiteFrame";
import {
  companyName,
  contactEmail,
  contactSections,
  officeAddress,
  officePhone,
  officePhoneHref,
  servicePages,
} from "@/lib/site-content";

export const metadata: Metadata = {
  title: "יצירת קשר | קוואנטום",
  description:
    "תיאום פגישה עם קוואנטום סוכנות לביטוח: טלפון 077-8888777, office@quantum-ins.co.il, או טופס פנייה. המלאכה 14 נתניה (בית תקשוב).",
  openGraph: {
    title: "יצירת קשר עם קוואנטום",
    description: "פרטי הקשר של קוואנטום וטופס פנייה מקוון.",
    type: "website",
    siteName: "קוואנטום",
  },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  const serviceSlug = typeof service === "string" ? service : undefined;
  const fromService = servicePages.find((item) => item.slug === serviceSlug);

  return (
    <SiteFrame sections={contactSections}>
      <section className="page-hero contact-hero">
        <BrandMotif className="page-hero-motif" surface="paper" />
        <div className="content-shell contact-layout">
          <div className="contact-intro" id="contact-methods">
            <nav aria-label="מיקום בעמוד" className="breadcrumb">
              <Link href="/">עמוד הבית</Link>
              <span aria-hidden="true">/</span>
              <span>יצירת קשר</span>
            </nav>
            <h1>נשמח להכיר</h1>
            <p className="lead">
              {fromService
                ? `השאירו פרטים ונחזור אליכם לתיאום פגישה בנושא ${fromService.navTitle}, או פנו אלינו ישירות.`
                : "השאירו פרטים ונחזור אליכם לתיאום פגישה, או פנו אלינו ישירות."}
            </p>
            <dl className="contact-details">
              <div>
                <dt>טלפון</dt>
                <dd>
                  <a href={`tel:${officePhoneHref}`}><bdi dir="ltr">{officePhone}</bdi></a>
                </dd>
              </div>
              <div>
                <dt>דוא״ל</dt>
                <dd>
                  <a href={`mailto:${contactEmail}`}><bdi dir="ltr">{contactEmail}</bdi></a>
                </dd>
              </div>
              <div>
                <dt>כתובת המשרד</dt>
                <dd>{officeAddress}</dd>
              </div>
            </dl>
            <p className="contact-company">{companyName}</p>
          </div>

          <div className="contact-form-card" id="enquiry-form">
            <h2>השארת פרטים</h2>
            <p>אין צורך לצרף מסמכים. נא לא לשלוח בטופס מספרי חשבון או מידע רפואי.</p>
            <EnquiryEmailForm defaultService={serviceSlug} />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

