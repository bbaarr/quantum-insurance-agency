import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BrandMotif from "@/components/brand/BrandMotif";
import QuantumMark from "@/components/brand/QuantumMark";
import SiteFrame from "@/components/site/SiteFrame";
import { servicePages } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "אודות קוואנטום | תכנון פיננסי, פנסיוני וביטוח",
  description:
    "קוואנטום היא בית מקצועי לביטוח, פנסיה ופיננסים: מומחיות, חשיבה אסטרטגית וראייה רחבה לעסקים, לארגונים וללקוחות פרטיים.",
  openGraph: {
    title: "אודות קוואנטום",
    description: "הרבה מעבר לסוכנות ביטוח. בית של פתרונות. שותפות של דרך.",
    type: "website",
    siteName: "קוואנטום",
  },
};

const sections = [
  { id: "overview", label: "אודות" },
  { id: "details", label: "הגישה שלנו" },
  { id: "next-step", label: "התהליך" },
];

const coverage = [
  "ביטוחי עסקים, רכוש, חבויות ואחריות מקצועית.",
  "ביטוחי פרט, חיים ובריאות.",
  "פתרונות פנסיוניים וחיסכון ארוך טווח.",
  "תכנון פיננסי, השקעות וניהול הון.",
  "תכנון פרישה ומיצוי זכויות.",
  "פתרונות ייעודיים לחברות, ארגונים וקולקטיבים.",
];

export default function AboutPage() {
  return (
    <SiteFrame sections={sections}>
      <section className="page-hero" id="overview">
        <BrandMotif className="page-hero-motif" data-parallax="8" surface="paper" />
        <div className="content-shell page-hero-inner">
          <nav aria-label="מיקום בעמוד" className="breadcrumb">
            <Link href="/">עמוד הבית</Link>
            <span aria-hidden="true">/</span>
            <span>אודות</span>
          </nav>
          <h1>הרבה מעבר לסוכנות ביטוח</h1>
          <p className="lead">בית של פתרונות. שותפות של דרך.</p>
          <Link className="button button-ink" href="/contact">להשארת פרטים</Link>
        </div>
      </section>

      <section className="section section-tight">
        <div className="content-shell prose-layout">
          <QuantumMark className="prose-mark" />
          <div className="prose">
            <p>
              QUANTUM היא בית מקצועי לביטוח, פנסיה ופיננסים, המשלב מומחיות, חשיבה אסטרטגית וראייה רחבה, במטרה להעניק לעסקים, לארגונים וללקוחות פרטיים מעטפת פתרונות מקיפה, מדויקת ומותאמת אישית.
            </p>
            <p>
              כחלק מקבוצת תקשוב, שבבעלות משפחת לבנת, אנו נהנים מעוצמה ארגונית, מתשתיות מתקדמות ומגב מקצועי איתן, לצד גישה אישית, דיסקרטית ושירות בסטנדרט גבוה.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-paper" id="details">
        <div className="content-shell points-layout">
          <div className="point-block" id="service-topic-1">
            <h2>מומחיות שרואה את התמונה המלאה</h2>
            <ul className="point-list">
              <li>
                <span aria-hidden="true" className="point-tick" />
                <span>
                  <p>
                    אנו מאמינים שניהול נכון של ביטחון כלכלי מתחיל בהבנה מעמיקה של הצרכים, בבחינת המצב הקיים ובזיהוי ההזדמנויות. באמצעות ניתוח ביטוחי, פנסיוני ופיננסי, אנו בונים פתרונות חכמים המשלבים הגנה, חיסכון, ניהול סיכונים ותכנון לטווח ארוך.
                  </p>
                </span>
              </li>
            </ul>
          </div>

          <div className="point-block" id="service-topic-2">
            <h2>מעטפת אחת. מגוון רחב של פתרונות.</h2>
            <ul className="point-list">
              {coverage.map((item) => (
                <li key={item}>
                  <span aria-hidden="true" className="point-tick" />
                  <span>
                    <p>{item}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="point-block" id="service-topic-3">
            <h2>ניסיון שמוביל. שירות שרואה אותך.</h2>
            <ul className="point-list">
              <li>
                <span aria-hidden="true" className="point-tick" />
                <span>
                  <p>
                    את הפעילות המקצועית מוביל שי ישראל, בעל ניסיון של למעלה מ-15 שנה בעולמות הביטוח, הפיננסים והפיתוח העסקי.
                  </p>
                </span>
              </li>
              <li>
                <span aria-hidden="true" className="point-tick" />
                <span>
                  <p>
                    אנו רואים בכל לקוח שותף לדרך. המחויבות שלנו היא לליווי מקצועי מתמשך, לחשיבה קדימה ולהתאמת הפתרונות המשתנים לצרכים האישיים והעסקיים לאורך זמן.
                  </p>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="closing-statement" id="next-step">
        <div className="content-shell closing-inner">
          <QuantumMark className="closing-mark" tone="light" />
          <div>
            <p>
              כל תהליך מתחיל בהיכרות, במיפוי וקבלת מידעים, בירור צרכים ומטרות בחינת חלופות שונות וקבלת החלטות ביחד עם הלקוח להמשך
            </p>
            <p>העוצמה של קבוצה גדולה. הדיוק של בית בוטיק.</p>
            <p>QUANTUM – כל הסיכונים. כל הפתרונות. כתובת אחת.</p>
            <Link className="button button-light" href="/contact">להשארת פרטים</Link>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="content-shell">
          <header className="section-header">
            <p className="kicker">תחומים נוספים</p>
            <h2>כל התחומים תחת קורת גג אחת.</h2>
          </header>
          <ul className="service-index service-index-compact">
            {servicePages.map((service) => (
              <li key={service.slug}>
                <Link className="service-row" href={`/services/${service.slug}`}>
                  <span className="service-row-title">{service.title}</span>
                  <span className="service-row-summary">{service.summary}</span>
                  <ArrowLeft aria-hidden="true" className="service-row-arrow" size={22} strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteFrame>
  );
}

