import { PillarHero } from "./pillar-hero";
import { ScrollSpyTOC } from "@/components/ui/scroll-spy-toc";

interface ContentPageProps {
  headline: string;
  subheadline?: string;
  breadcrumbs: { label: string; href?: string }[];
  children: React.ReactNode;
  tocItems?: { label: string; href: string; active?: boolean }[];
}

export function ContentPage({
  headline,
  subheadline,
  breadcrumbs,
  children,
  tocItems,
}: ContentPageProps) {
  return (
    <div>
      <PillarHero
        headline={headline}
        subheadline={subheadline || ""}
        breadcrumbs={breadcrumbs}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex gap-12">
          {tocItems && (
            <ScrollSpyTOC
              items={tocItems.map(({ label, href }) => ({ label, href }))}
            />
          )}
          <article className="flex-1 min-w-0 max-w-3xl prose prose-lg">
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}
