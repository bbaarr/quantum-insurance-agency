import ServiceTemplate from "@/components/site/ServiceTemplate";
import { businessMore } from "@/lib/business-content";
import { orderedServicePages, type ServicePageContent } from "@/lib/site-content";

interface ServiceDetailPageProps {
  service: ServicePageContent;
}

/** The business page's extra section: shorter topics without a page of their own. */
function BusinessMoreSection() {
  return (
    <section className="svc-more" id="more-business">
      <div className="content-shell">
        <header className="svc-block-header">
          <span aria-hidden="true" className="svc-block-index">+</span>
          <div>
            <h2>{businessMore.title}</h2>
            <p className="svc-block-lead">{businessMore.lead}</p>
          </div>
        </header>
        <ul className="svc-more-grid">
          {businessMore.groups.map((group) => (
            <li className="svc-more-card" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.text}</p>
              {group.items.length > 0 ? (
                <ul className="svc-more-list">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const isBusiness = service.slug === "business-insurance";
  const related = orderedServicePages
    .filter((item) => item.slug !== service.slug)
    .map((item) => ({ href: `/services/${item.slug}`, label: item.navTitle }));

  return (
    <ServiceTemplate
      breadcrumbs={[{ href: "/", label: "עמוד הבית" }, { label: service.navTitle }]}
      closing={service.closing}
      contactHref={`/contact?service=${service.slug}`}
      extraSections={isBusiness ? [{ id: "more-business", label: businessMore.title }] : []}
      faq={service.faq}
      intro={service.intro}
      kicker={service.tagline ?? service.navTitle}
      lists={service.lists}
      related={{ title: "תחומים נוספים", links: related }}
      title={service.title}
    >
      {isBusiness ? <BusinessMoreSection /> : null}
    </ServiceTemplate>
  );
}
