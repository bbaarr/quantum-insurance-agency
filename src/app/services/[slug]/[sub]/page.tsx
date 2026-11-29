import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceTemplate from "@/components/site/ServiceTemplate";
import { businessBasePath, businessSubpages } from "@/lib/business-content";
import { servicePages } from "@/lib/site-content";

interface SubpageRouteProps {
  params: Promise<{ slug: string; sub: string }>;
}

const business = servicePages.find((service) => service.slug === "business-insurance");

/** Only ביטוחי עסקים has subcategory pages. */
export const dynamicParams = false;

export function generateStaticParams() {
  return businessSubpages.map((page) => ({ slug: "business-insurance", sub: page.slug }));
}

function findPage(slug: string, sub: string) {
  if (slug !== "business-insurance") return undefined;
  return businessSubpages.find((page) => page.slug === sub);
}

export async function generateMetadata({ params }: SubpageRouteProps): Promise<Metadata> {
  const { slug, sub } = await params;
  const page = findPage(slug, sub);

  if (!page) {
    return { title: "העמוד לא נמצא | קוואנטום" };
  }

  const title = `${page.title} | קוואנטום`;
  const description = page.intro[0];

  return {
    title,
    description,
    openGraph: { title, description, type: "website", siteName: "קוואנטום" },
  };
}

export default async function BusinessSubpage({ params }: SubpageRouteProps) {
  const { slug, sub } = await params;
  const page = findPage(slug, sub);

  if (!page || !business) notFound();

  const related = [
    { href: businessBasePath, label: "כל ביטוחי העסקים" },
    ...businessSubpages
      .filter((item) => item.slug !== page.slug)
      .map((item) => ({ href: `${businessBasePath}/${item.slug}`, label: item.navTitle })),
  ];

  return (
    <ServiceTemplate
      breadcrumbs={[
        { href: "/", label: "עמוד הבית" },
        { href: businessBasePath, label: business.navTitle },
        { label: page.navTitle },
      ]}
      closing={business.closing}
      contactHref={`/contact?service=${business.slug}`}
      faq={page.faq}
      intro={page.intro}
      kicker={page.tagline ?? business.navTitle}
      lists={page.lists}
      related={{ title: "פתרונות עסקיים נוספים", links: related }}
      title={page.title}
    />
  );
}
