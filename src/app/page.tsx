import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import BrandMotif from "@/components/brand/BrandMotif";
import QuantumLogo from "@/components/brand/QuantumLogo";
import SiteFrame from "@/components/site/SiteFrame";
import SolutionsStrip from "@/components/site/SolutionsStrip";
import { homeSections, orderedServicePages } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "קוואנטום | ביטוח, פנסיה ותכנון פיננסי",
  description:
    "קוואנטום סוכנות לביטוח: תכנון פיננסי, פנסיוני ופרישה, ביטוחי פרט, עסקים, רכוש וחבויות למשפחות ולעסקים.",
  openGraph: {
    title: "קוואנטום | ביטוח, פנסיה ותכנון פיננסי",
    description: "תכנון פיננסי, פנסיוני וביטוחי למשפחות ולעסקים.",
    type: "website",
    siteName: "קוואנטום",
  },
};

/** The four-step approach, as given on the reference text. */
const approachSteps = [
  {
    label: "מכירים ומבינים",
    text: "לומדים להכיר אתכם, את הפעילות העסקית או האישית, הצרכים, המטרות והסיכונים.",
  },
  {
    label: "מנתחים את התמונה",
    text: "בוחנים את המצב הקיים, הכיסויים, החשיפות והפערים ומזהים הזדמנויות לשיפור.",
  },
  {
    label: "בונים את הפתרון",
    text: "מגבשים פתרונות מותאמים מתוך מגוון רחב של חברות ביטוח, מוצרים ואפיקים פיננסיים.",
  },
  {
    label: "מלווים לאורך הדרך",
    text: "ממשיכים ללוות, לעדכן ולדייק את הפתרונות בהתאם לשינויים, לצרכים ולאירועי החיים והעסק.",
  },
];

/** Decorative ticker under the hero (hidden from screen readers; the same areas are listed below). */
const marqueeItems = [
  "ביטוח עסקי",
  "סייבר",
  "דירקטורים ונושאי משרה",
  "ביטוח בריאות",
  "ביטוח חיים",
  "פנסיה",
  "גמל והשתלמות",
  "תכנון פיננסי",
  "תכנון פרישה",
  "ביטוח אלמנטרי",
  "נסיעות לחו״ל",
];

export default function Home() {
  return (
    <SiteFrame sections={homeSections}>
      <section className="home-hero" id="home">
        <BrandMotif className="hero-motif" data-parallax="8" surface="paper" />
        <figure className="home-hero-image">
          <Image
            alt="מגדל זכוכית וקו עירוני באור בוקר בהיר"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 58vw"
            src="/quantum-skyline.webp"
          />
        </figure>
        <div className="content-shell home-hero-inner">
          <p className="kicker">לא עוד סוכנות ביטוח. בית של פתרונות.</p>
          <h1>
            כל הסיכונים
            <br />
            כל הפתרונות
            <br />
            <span className="hero-accent">כתובת אחת</span>
          </h1>
          <p className="lead">
            מעטפת ביטוחית ופיננסית מקיפה לעסקים, לארגונים וללקוחות פרטיים. שילוב של מומחיות, ניסיון וגישה למגוון רחב של פתרונות בכל ענפי הביטוח, המאפשרים לנו להתאים לכל לקוח את המענה הנכון עבורו.
          </p>
        </div>
      </section>

      <div aria-hidden="true" className="marquee">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span className="marquee-item" key={`${item}-${index}`}>
              {item}
              <span className="marquee-mark" />
            </span>
          ))}
        </div>
      </div>

      <section className="section intro-band" aria-labelledby="solutions-heading">
        <div className="content-shell">
          <div className="intro-band-head">
            <h2 className="intro-band-title" id="solutions-heading">
              פתרונות ביטוח ופיננסים בכל תחומי החיים
            </h2>
          </div>
          <SolutionsStrip />
        </div>
      </section>

      <section className="section section-ink" id="approach">
        <div className="content-shell approach-layout">
          <header className="section-header">
            <p className="kicker">הגישה שלנו</p>
            <h2>
              מתחילים בהבנת הצרכים
              <br />
              מסיימים בפתרון הנכון
            </h2>
            <p>
              בין אם מדובר בעסק, בארגון או במשפחה – אנחנו משלבים היכרות מעמיקה עם הצרכים, ניתוח מקצועי של הסיכונים, בניית מעטפת ביטוחית ופיננסית מדויקת וליווי לאורך הדרך.
            </p>
          </header>
          <ol className="approach-steps">
            {approachSteps.map((step, index) => (
              <li key={step.label}>
                <span className="approach-number">{index + 1}</span>
                <h3>{step.label}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="services">
        <div className="content-shell">
          <header className="section-header">
            <p className="kicker">תחומי השירות</p>
            <h2>שישה תחומים, תמונה אחת</h2>
          </header>

          <ol className="service-index">
            {orderedServicePages.map((service, index) => (
              <li key={service.slug}>
                <Link className="service-row" href={`/services/${service.slug}`}>
                  <span className="service-row-number">{index + 1}</span>
                  <span className="service-row-title">{service.title}</span>
                  <span className="service-row-summary">{service.summary}</span>
                  <ArrowLeft aria-hidden="true" className="service-row-arrow" size={22} strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta-band" id="contact">
        <BrandMotif className="cta-motif" data-parallax="10" surface="ink" />
        <div className="content-shell cta-band-inner">
          <QuantumLogo className="cta-logo" layout="stacked" tone="light" />
          <div>
            <h2>נשמח להכיר</h2>
            <p>ניפגש, נכיר, נלמד את הצרכים שלך ונתאים לך את התכנית המתאימה לך ביותר</p>
          </div>
          <Link className="button button-light" href="/contact">
            להשארת פרטים
            <ArrowUpLeft aria-hidden="true" size={17} strokeWidth={1.8} />
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}


