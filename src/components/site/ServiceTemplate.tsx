import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpLeft, Check } from "lucide-react";
import BrandMotif from "@/components/brand/BrandMotif";
import QuantumMark from "@/components/brand/QuantumMark";
import SiteFrame from "@/components/site/SiteFrame";
import type { ServiceFaq, ServiceList, ServicePoint } from "@/lib/site-content";
import "./service-template.css";

/*
  One design for every service page (the six main areas and the business
  subcategories): a "blueprint" hero with an at-a-glance panel, then each list
  rendered by its shape — numbered lists as steps, plain lists as a check grid,
  linked lists as cards, a lone paragraph as a dark statement band.
*/

export interface ServiceTemplateProps {
  breadcrumbs: { href?: string; label: string }[];
  kicker: string;
  title: string;
  intro: string[];
  lists: ServiceList[];
  closing: string[];
  faq: ServiceFaq[];
  contactHref: string;
  related: { title: string; links: { href: string; label: string }[] };
  /** Extra sections placed after the lists (the business page's "more" section). */
  children?: ReactNode;
  /** Extra entries for the "in this page" menu, matching ids inside `children`. */
  extraSections?: { id: string; label: string }[];
}

const pad = (n: number) => String(n).padStart(2, "0");

/** An item's paragraph plus any short sub-points under it. */
function ItemBody({ item }: { item: ServicePoint }) {
  return (
    <>
      {item.text ? <p>{item.text}</p> : null}
      {item.points?.length ? (
        <ul className="svc-points">
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

type BlockKind = "cards" | "statement" | "steps" | "checks";

function blockKind(list: ServiceList): BlockKind {
  if (list.items.some((item) => item.href)) return "cards";
  if (list.items.length === 0 || (list.items.length === 1 && !list.items[0].label)) return "statement";
  return list.numbered ? "steps" : "checks";
}

function BlockHeader({ list, index }: { list: ServiceList; index: number }) {
  return (
    <header className="svc-block-header">
      <span aria-hidden="true" className="svc-block-index">{pad(index + 1)}</span>
      <div>
        <h2>{list.title}</h2>
        {list.lead ? <p className="svc-block-lead">{list.lead}</p> : null}
      </div>
    </header>
  );
}

function ServiceBlock({ list, index, id, tone }: { list: ServiceList; index: number; id: string; tone: "paper" | "mist" }) {
  const kind = blockKind(list);

  if (kind === "statement") {
    const text = list.items[0]?.text ?? list.lead ?? "";
    return (
      <section className="svc-statement" id={id}>
        <BrandMotif className="svc-statement-motif" data-parallax="10" surface="ink" />
        <div className="content-shell svc-statement-inner">
          <p className="svc-eyebrow svc-eyebrow-light">
            <span aria-hidden="true">{pad(index + 1)}</span>
            {list.title}
          </p>
          <p className="svc-statement-text">{text}</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`svc-block svc-block-${tone}`} id={id}>
      <div className="content-shell">
        <BlockHeader index={index} list={list} />

        {kind === "steps" ? (
          <ol className="svc-steps">
            {list.items.map((item, i) => (
              <li className="svc-step" key={item.label ?? item.text}>
                <span aria-hidden="true" className="svc-step-number">{pad(i + 1)}</span>
                {item.label ? <h3>{item.label}</h3> : null}
                <ItemBody item={item} />
              </li>
            ))}
          </ol>
        ) : null}

        {kind === "checks" ? (
          <ul className="svc-checks">
            {list.items.map((item) => (
              <li className="svc-check" key={item.label ?? item.text}>
                <span aria-hidden="true" className="svc-check-icon">
                  <Check size={15} strokeWidth={2.4} />
                </span>
                <div>
                  {item.label ? <h3>{item.label}</h3> : null}
                  <ItemBody item={item} />
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        {kind === "cards" ? (
          <ul className="svc-cards">
            {list.items.map((item, i) => (
              <li className="svc-card" key={item.label ?? item.text}>
                <span aria-hidden="true" className="svc-card-index">{pad(i + 1)}</span>
                {item.label ? <h3>{item.label}</h3> : null}
                <ItemBody item={item} />
                {item.href ? (
                  <Link className="svc-card-link" href={item.href}>
                    למידע נוסף
                    <span className="sr-only"> על {item.label}</span>
                    <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.8} />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export default function ServiceTemplate({
  breadcrumbs,
  kicker,
  title,
  intro,
  lists,
  closing,
  faq,
  contactHref,
  related,
  children,
  extraSections = [],
}: ServiceTemplateProps) {
  const [lead, ...moreIntro] = intro;
  const blockIds = lists.map((_, index) => `part-${index + 1}`);
  const sections = [
    { id: "overview", label: "על השירות" },
    ...lists.map((list, index) => ({ id: blockIds[index], label: list.title })),
    ...extraSections,
    ...(faq.length > 0 ? [{ id: "questions", label: "שאלות נפוצות" }] : []),
    { id: "next-step", label: "תיאום פגישה" },
  ];
  // Light blocks alternate paper / mist; dark statements break the rhythm.
  let lightCount = 0;

  return (
    <SiteFrame sections={sections}>
      <section className="svc-hero" id="overview">
        <BrandMotif className="svc-hero-motif" data-parallax="8" surface="paper" />
        <div className="content-shell svc-hero-inner">
          <div className="svc-hero-copy">
            <nav aria-label="מיקום בעמוד" className="svc-breadcrumb">
              {breadcrumbs.map((crumb, index) => (
                <span className="svc-breadcrumb-item" key={crumb.label}>
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {crumb.href ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
            <p className="svc-eyebrow svc-hero-kicker">
              <span aria-hidden="true" className="svc-eyebrow-dot" />
              {kicker}
            </p>
            <h1>{title}</h1>
            {lead ? <p className="svc-hero-lead">{lead}</p> : null}
            <div className="svc-hero-actions">
              <Link className="button button-ink" href={contactHref}>
                לתיאום פגישה
                <ArrowUpLeft aria-hidden="true" size={17} strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          <aside aria-label="בעמוד הזה" className="svc-glance">
            <p className="svc-glance-title">בעמוד הזה</p>
            <ol>
              {sections.slice(1).map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span aria-hidden="true">{pad(index + 1)}</span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
            <QuantumMark className="svc-glance-mark" tone="light" />
          </aside>
        </div>
      </section>

      {moreIntro.length > 0 ? (
        <section className="svc-intro">
          <div className="content-shell svc-intro-inner">
            <p className="svc-intro-pull">{moreIntro[0]}</p>
            {moreIntro.length > 1 ? (
              <div className="svc-intro-rest">
                {moreIntro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {lists.map((list, index) => {
        const isStatement = blockKind(list) === "statement";
        const tone = isStatement ? "paper" : lightCount++ % 2 === 0 ? "mist" : "paper";
        return <ServiceBlock id={blockIds[index]} index={index} key={list.title} list={list} tone={tone} />;
      })}

      {children}

      {faq.length > 0 ? (
        <section className="svc-faq" id="questions">
          <div className="content-shell svc-faq-inner">
            <header className="svc-faq-header">
              <p className="svc-eyebrow">
                <span aria-hidden="true" className="svc-eyebrow-dot" />
                שאלות נפוצות
              </p>
              <h2>מה שואלים אותנו</h2>
            </header>
            <div className="svc-faq-list">
              {faq.map((item) => (
                <details className="svc-faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="svc-closing" id="next-step">
        <div className="content-shell svc-closing-inner">
          <div className="svc-closing-copy">
            {closing.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Link className="button button-light" href={contactHref}>
            לתיאום פגישה
            <ArrowUpLeft aria-hidden="true" size={17} strokeWidth={1.8} />
          </Link>
        </div>
      </section>

      {related.links.length > 0 ? (
        <section className="svc-related">
          <div className="content-shell">
            <p className="svc-related-title">{related.title}</p>
            <ul className="svc-related-list">
              {related.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label}
                    <ArrowLeft aria-hidden="true" size={15} strokeWidth={1.8} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </SiteFrame>
  );
}
