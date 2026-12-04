import Link from "next/link";
import { CalendarDays, Info, Mail, Phone } from "lucide-react";
import BrandMotif from "@/components/brand/BrandMotif";
import LegalToc from "@/components/legal/LegalToc";
import SiteFrame from "@/components/site/SiteFrame";
import type { LegalBlock, LegalDocument } from "@/lib/legal-documents";
import { companyName, contactEmail, officePhone, officePhoneHref } from "@/lib/site-content";
import "./legal.css";

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return <p className="legal-text">{block.text}</p>;
    case "list":
      return (
        <ul className={block.style === "checks" ? "legal-list legal-list-checks" : "legal-list"}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "facts": {
      const stacked = block.items.some((item) => item.value.length > 120);
      return (
        <dl className={stacked ? "legal-facts legal-facts-stacked" : "legal-facts"}>
          {block.items.map((item) => (
            <div className={item.value.length > 40 ? "is-long" : undefined} key={item.label}>
              <dt>{item.label}</dt>
              <dd>
                {item.href ? (
                  <a href={item.href}>{item.ltr ? <bdi dir="ltr">{item.value}</bdi> : item.value}</a>
                ) : item.ltr ? (
                  <bdi dir="ltr">{item.value}</bdi>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
    }
    case "timeline":
      return (
        <ol className="legal-timeline">
          {block.items.map((item) => (
            <li key={item.label}>
              <span className="legal-timeline-label">{item.label}</span>
              <span className="legal-timeline-value">
                <span className="legal-timeline-prefix">עד</span>
                <strong>{item.value}</strong>
                <span>{item.unit}</span>
              </span>
            </li>
          ))}
        </ol>
      );
    case "note":
      return (
        <p className="legal-note">
          <Info aria-hidden="true" size={20} strokeWidth={1.8} />
          <span>{block.text}</span>
        </p>
      );
  }
}

interface LegalDocumentPageProps {
  document: LegalDocument;
}

/** Shared layout for the service charter, privacy policy and accessibility statement. */
export default function LegalDocumentPage({ document: doc }: LegalDocumentPageProps) {
  const contents = doc.sections.map((section) => ({ id: section.id, title: section.title }));
  const frameSections = [
    { id: "legal-intro", label: doc.shortTitle },
    ...contents.map((item) => ({ id: item.id, label: item.title })),
  ];

  return (
    <SiteFrame sections={frameSections}>
      <section className="page-hero legal-hero" id="legal-intro">
        <BrandMotif className="page-hero-motif legal-hero-motif" surface="ink" />
        <div className="content-shell page-hero-inner">
          <nav aria-label="מיקום בעמוד" className="breadcrumb">
            <Link href="/">עמוד הבית</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{doc.shortTitle}</span>
          </nav>
          <p className="kicker">קוואנטום סוכנות לביטוח</p>
          <h1>{doc.title}</h1>
          <p className="lead">{doc.lead}</p>
          <ul className="legal-meta">
            {doc.updated ? (
              <li>
                <CalendarDays aria-hidden="true" size={16} strokeWidth={1.8} />
                עודכן לאחרונה: {doc.updated}
              </li>
            ) : null}
            <li>{doc.sections.length} סעיפים</li>
          </ul>
        </div>
      </section>

      <section className="legal-body" id="legal-content">
        <div className="content-shell legal-layout">
          <LegalToc items={contents} />

          <div className="legal-main">
            <div className="legal-intro">
              {doc.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ol className="legal-sections">
              {doc.sections.map((section, index) => (
                <li key={section.id}>
                  <article aria-labelledby={`${section.id}-title`} className="legal-section" id={section.id}>
                    <header className="legal-section-header">
                      <span aria-hidden="true" className="legal-section-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 id={`${section.id}-title`}>{section.title}</h2>
                    </header>
                    <div className="legal-section-body">
                      {section.blocks.map((block, blockIndex) => (
                        <Block block={block} key={blockIndex} />
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ol>

            {doc.closing?.length ? (
              <div className="legal-closing">
                {doc.closing.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="legal-closing-sign">{companyName}</p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="legal-help-title" className="legal-help">
        <div className="content-shell legal-help-inner">
          <div>
            <h2 id="legal-help-title">יש שאלה? אנחנו כאן</h2>
            <p>אפשר לפנות אלינו בכל נושא שעלה במסמך – נשמח לעזור.</p>
          </div>
          <div className="legal-help-actions">
            <a className="button button-light" href={`tel:${officePhoneHref}`}>
              <Phone aria-hidden="true" size={17} strokeWidth={1.8} />
              <bdi dir="ltr">{officePhone}</bdi>
            </a>
            <a className="button legal-help-quiet" href={`mailto:${contactEmail}`}>
              <Mail aria-hidden="true" size={17} strokeWidth={1.8} />
              <bdi dir="ltr">{contactEmail}</bdi>
            </a>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
