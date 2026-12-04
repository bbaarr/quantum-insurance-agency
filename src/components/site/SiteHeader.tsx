import Link from "next/link";
import QuantumLogo from "@/components/brand/QuantumLogo";
import HeaderNav from "@/components/site/HeaderNav";
import { orderedServicePages } from "@/lib/site-content";

const links = [
  { href: "/about", label: "אודות" },
  ...orderedServicePages.map((service) => ({ href: `/services/${service.slug}`, label: service.navTitle })),
  { href: "/consultation", label: "מתייעצים עם QUANTUM" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link aria-label="קוואנטום — לעמוד הבית" className="header-logo" href="/">
          <QuantumLogo layout="inline" tone="dark" />
        </Link>

        <HeaderNav links={links} />

        <Link className="button button-ink header-cta" href="/contact">
          להשארת פרטים
        </Link>
      </div>
      <span aria-hidden="true" className="scroll-progress" />
    </header>
  );
}
