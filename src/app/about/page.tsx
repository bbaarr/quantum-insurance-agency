import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import BrandMotif from "@/components/brand/BrandMotif";
import QuantumLogo from "@/components/brand/QuantumLogo";
import QuantumMark from "@/components/brand/QuantumMark";
import SiteFrame from "@/components/site/SiteFrame";
import "./about.css";

export const metadata: Metadata = {
  title: "אודות קוואנטום | בית של פתרונות. שותפות של דרך",
  description:
    "קוואנטום היא בית מקצועי לביטוח, פנסיה ופיננסים, המעניק מעטפת פתרונות מקיפה לעסקים, ארגונים ולקוחות פרטיים.",
  openGraph: {
    title: "אודות קוואנטום",
    description: "הרבה מעבר לסוכנות ביטוח. בית של פתרונות. שותפות של דרך",
    type: "website",
    siteName: "קוואנטום",
  },
};

const sections = [
  { id: "overview", label: "אודות" },
  { id: "details", label: "מי אנחנו" },
  { id: "next-step", label: "יצירת קשר" },
];

const expertise = [
  "ביטוחי עסקים, רכוש, חבויות ואחריות מקצועית.",
  "ביטוחי פרט, חיים, בריאות ורכוש.",
  "פתרונות פנסיוניים וחיסכון ארוך טווח.",
  "תכנון פיננסי, השקעות וניהול הון.",
  "תכנון פרישה ומיצוי זכויות.",
  "פתרונות ביטוחיים ופיננסיים לחברות, ארגונים וקולקטיבים.",
];

export default function AboutPage() {
  return (
    <SiteFrame sections={sections}>
      {/* Dark opening band: logo, title and the two-line introduction side by side. */}
      <section className="about-hero" id="overview">
        <BrandMotif className="about-hero-motif" data-parallax="8" surface="ink" />
        <div className="content-shell about-hero-inner">
          <div className="about-hero-copy">
            <nav aria-label="מיקום בעמוד" className="about-breadcrumb">
              <Link href="/">עמוד הבית</Link>
              <span aria-hidden="true">/</span>
              <span>אודות</span>
            </nav>
            <p className="about-eyebrow">
              <span>קוואנטום – QUANTUM</span>
              <span className="about-eyebrow-rule" aria-hidden="true" />
              <span>הרבה מעבר לסוכנות ביטוח</span>
            </p>
            <h1>
              בית של פתרונות
              <br />
              <span className="about-gradient-text">שותפות של דרך</span>
            </h1>
          </div>
          <div className="about-hero-side">
            <QuantumLogo className="about-hero-logo" layout="stacked" tone="light" />
            <p>
              קוואנטום היא בית מקצועי לביטוח, פנסיה ופיננסים, המעניק מעטפת פתרונות מקיפה לעסקים, ארגונים ולקוחות פרטיים.
            </p>
            <p>
              אנו מאמינים שניהול נכון של ביטחון כלכלי מתחיל בראייה רחבה, בהבנה מעמיקה של הצרכים וביכולת לחבר בין מגוון תחומי מומחיות לכדי פתרון אחד שלם.
            </p>
          </div>
        </div>
      </section>

      {/* Bento grid: every block of the story visible at once, instead of one long column. */}
      <section className="about-bento-section" id="details">
        <div className="content-shell about-bento">
          <article className="about-card about-card-group">
            <span className="about-card-index" aria-hidden="true">01</span>
            <p>
              סוכנות ביטוח QUANTUM בבעלות משותפת של קבוצת תקשוב ושל שי ישראל, נהנית מגב ארגוני איתן, מתשתיות שירות מתקדמות ומתרבות ארגונית המבוססת על מקצועיות, מצוינות ושירות. השילוב בין העוצמה והיכולות של הקבוצה לבין מומחיות מקצועית בעולמות הביטוח והפיננסים מאפשר לנו להעניק ללקוחותינו מענה רחב, איכותי ומותאם אישית.
            </p>
          </article>

          <article className="about-card about-card-lead">
            <p className="about-stat" aria-hidden="true">
              <bdi dir="ltr">15+</bdi>
              <span>שנות ניסיון</span>
            </p>
            <h2>ניסיון שמוביל. חשיבה שרואה קדימה</h2>
            <p>
              את הפעילות המקצועית של QUANTUM מוביל שי ישראל, בעל ניסיון של למעלה מ-15 שנה בעולמות הביטוח, הפיננסים והפיתוח העסקי. ניסיונו המצטבר, היכרותו המעמיקה עם שוק הביטוח וההבנה הרחבה של צורכי לקוחות פרטיים ועסקיים מהווים בסיס לתפיסת השירות והמקצועיות של החברה.
            </p>
          </article>

          <article className="about-card about-card-picture">
            <span className="about-card-index" aria-hidden="true">02</span>
            <h2>מסתכלים על התמונה המלאה</h2>
            <p>
              הגישה שלנו מתחילה בהיכרות מעמיקה עם הלקוח ועם הצרכים הייחודיים שלו. עוד לפני הפגישה, אנו נערכים לבחינת המצב הקיים, מנתחים את התיק הביטוחי והפנסיוני, בוחנים את הכיסויים, העלויות והחשיפות ומצליבים את הנתונים עם המצב האישי, המשפחתי או העסקי.
            </p>
            <p>
              מתוך הבנה זו אנו מגבשים פתרונות מדויקים, תוך בחינת חלופות, התאמת הכיסויים וניצול נכון של האפשרויות הקיימות בשוק.
            </p>
          </article>

          <article className="about-card about-card-expertise">
            <span className="about-card-index" aria-hidden="true">03</span>
            <h2>מומחיות רחבה. מעטפת אחת</h2>
            <p>פעילות QUANTUM משתרעת על פני מגוון רחב של תחומים:</p>
            <ul className="about-expertise-list">
              {expertise.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="about-card about-card-partners">
            <span className="about-card-index" aria-hidden="true">04</span>
            <h2>השותפים שלכם לאורך הדרך</h2>
            <p>
              מערכת היחסים שלנו עם הלקוחות אינה מסתיימת בהתאמת פתרון או ברכישת פוליסה. אנו מאמינים בליווי מתמשך, בבחינה תקופתית ובהתאמת המעטפת הביטוחית והפיננסית לשינויים בחיים, במשפחה ובעולם העסקי.
            </p>
            <p>
              המחויבות שלנו היא להעמיד לרשות כל לקוח ידע, ניסיון, מקצועיות ויכולת לראות מעבר לצורך המיידי – מתוך מטרה לייצר עבורו ביטחון ושקט לאורך זמן.
            </p>
          </article>
        </div>
      </section>

      {/* Closing line with the Q. */}
      <section className="about-closing" id="next-step">
        <div className="content-shell about-closing-inner">
          <QuantumMark className="about-closing-mark" tone="light" />
          <p className="about-closing-line">
            העוצמה של קבוצה גדולה
            <br />
            <span className="about-gradient-text">תשומת הלב לפרטים הקטנים</span>
          </p>
          <Link className="button button-light" href="/contact">
            להשארת פרטים
            <ArrowUpLeft aria-hidden="true" size={17} strokeWidth={1.8} />
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
