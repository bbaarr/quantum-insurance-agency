import Link from "next/link";
import QuantumLogo from "@/components/brand/QuantumLogo";
import {
  companyName,
  contactEmail,
  officeAddress,
  officePhone,
  officePhoneHref,
  servicePages,
} from "@/lib/site-content";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="content-shell footer-grid">
        <div className="footer-brand">
          <Link aria-label="קוואנטום — לעמוד הבית" href="/">
            <QuantumLogo layout="stacked" tone="light" />
          </Link>
        </div>

        <nav aria-label="תחומי השירות" className="footer-column">
          <p className="footer-label">תחומי השירות</p>
          {servicePages.map((service) => (
            <Link href={`/services/${service.slug}`} key={service.slug}>{service.navTitle}</Link>
          ))}
        </nav>

        <div className="footer-column">
          <p className="footer-label">דברו איתנו</p>
          <a href={`tel:${officePhoneHref}`}><bdi dir="ltr">{officePhone}</bdi></a>
          <a href={`mailto:${contactEmail}`}><bdi dir="ltr">{contactEmail}</bdi></a>
        </div>

        <div className="footer-column">
          <p className="footer-label">כתובת המשרד</p>
          <p>{officeAddress}</p>
        </div>
      </div>

      <nav aria-label="מידע ושירותים נוספים" className="content-shell footer-legal-links">
        <Link href="/consultation">מתייעצים עם QUANTUM</Link>
        <Link href="/articles">מאמרים</Link>
        <Link href="/service-charter">אמנת השירות</Link>
        <Link href="/privacy">מדיניות פרטיות</Link>
        <Link href="/accessibility">הצהרת נגישות</Link>
      </nav>

      <div className="content-shell footer-base">
        <p>{companyName}</p>
        <p>
          תכנון פיננסי והשקעות אינם מבטיחים תשואה או הכנסה עתידית. הכיסוי הביטוחי נקבע לפי תנאי הפוליסה שהונפקה, והוא כפוף לחיתום ולהוראות הדין.
        </p>
      </div>
    </footer>
  );
}

