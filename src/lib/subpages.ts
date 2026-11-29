import { businessSubpages, type BusinessSubpage } from "@/lib/business-content";
import { personalSubpages } from "@/lib/personal-content";

/** Service areas that have pages of their own under them, keyed by the parent's slug. */
export const subpagesByService: Record<string, BusinessSubpage[]> = {
  "business-insurance": businessSubpages,
  "personal-insurance": personalSubpages,
};

export function subpagesFor(slug: string): BusinessSubpage[] {
  return subpagesByService[slug] ?? [];
}
