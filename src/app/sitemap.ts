import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { businessBasePath, businessSubpages } from "@/lib/business-content";
import { siteRoutes } from "@/lib/site-content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await siteUrl();

  // The About page follows the home page, as it does in the menu.
  // Business subcategory pages follow their parent page.
  const routes = siteRoutes.flatMap((route) => {
    if (route.href === "/") return [route, { href: "/about", label: "אודות" }];
    if (route.href === businessBasePath) {
      return [route, ...businessSubpages.map((page) => ({ href: `${businessBasePath}/${page.slug}`, label: page.navTitle }))];
    }
    return [route];
  });

  return routes.map((route, index) => ({
    url: `${base}${route.href}`,
    changeFrequency: "monthly",
    priority: route.href === "/" ? 1 : index === routes.length - 1 ? 0.7 : 0.8,
  }));
}
