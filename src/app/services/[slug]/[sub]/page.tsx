import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceTemplate from "@/components/site/ServiceTemplate";
import { servicePages } from "@/lib/site-content";
import { subpagesByService } from "@/lib/subpages";

interface SubpageRouteProps {
  params: Promise<{ slug: string; sub: string }>;
}

/** Only areas listed in subpagesByService (business, personal) have pages under them. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.entries(subpagesByService).flatMap(([slug, pages]) =>
    pages.map((page) => ({ slug, sub: page.slug })),
  );
}

function findPage(slug: string, sub: string) {
  return subpagesByService[slug]?.find((page) => page.slug === sub);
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

const relatedTitles: Record<string, string> = {
  "business-insurance": "פתרונות עסקיים נוספים",
  "personal-insurance": "ביטוחי פרט נוספים",
};

export default async function ServiceSubpage({ params }: SubpageRouteProps) {
  const { slug, sub } = await params;
  const page = findPage(slug, sub);
  const parent = servicePages.find((service) => service.slug === slug);

  if (!page || !parent) notFound();

  const basePath = `/services/${parent.slug}`;
  const related = [
    { href: basePath, label: `עמוד ראשי – ${parent.navTitle}` },
    ...(subpagesByService[slug] ?? [])
      .filter((item) => item.slug !== page.slug)
      .map((item) => ({ href: `${basePath}/${item.slug}`, label: item.navTitle })),
  ];

  return (
    <ServiceTemplate
      breadcrumbs={[
        { href: "/", label: "עמוד הבית" },
        { href: basePath, label: parent.navTitle },
        { label: page.navTitle },
      ]}
      closing={parent.closing}
      contactHref={`/contact?service=${parent.slug}`}
      faq={page.faq}
      intro={page.intro}
      kicker={page.tagline ?? parent.navTitle}
      lists={page.lists}
      related={{ title: relatedTitles[slug] ?? "נושאים נוספים", links: related }}
      title={page.title}
    />
  );
}
