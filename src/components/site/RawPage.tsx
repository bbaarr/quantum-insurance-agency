import SiteFrame from "@/components/site/SiteFrame";

interface RawPageProps {
  html: string;
  sections: { id: string; label: string }[];
}

/**
 * Renders a page body that is kept as markup, so the type, spacing and section
 * structure stay identical to the baseline site.
 */
export default function RawPage({ html, sections }: RawPageProps) {
  return (
    <SiteFrame sections={sections}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </SiteFrame>
  );
}

