import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { siteRoutes } from "@/lib/site-content";
import { subpagesByService } from "@/lib/subpages";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await siteUrl();

  // The About page follows the home page, as it does in the menu.
  // Subpages (business, personal) follow their parent page.
  const routes = siteRoutes.flatMap((route) => {
    if (route.href === "/") return [route, { href: "/about", label: "אודות" }];
    const slug = route.href.startsWith("/services/") ? route.href.slice("/services/".length) : "";
    const subpages = subpagesByService[slug] ?? [];
    return [route, ...subpages.map((page) => ({ href: `${route.href}/${page.slug}`, label: page.navTitle }))];
  });

  return routes.map((route, index) => ({
    url: `${base}${route.href}`,
    changeFrequency: "monthly",
    priority: route.href === "/" ? 1 : index === routes.length - 1 ? 0.7 : 0.8,
  }));
}
