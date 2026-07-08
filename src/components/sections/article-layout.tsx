import { PillarHero } from "./pillar-hero";

interface ArticleLayoutProps {
  headline: string;
  subheadline: string;
  breadcrumbs: { label: string; href?: string }[];
  children: React.ReactNode;
  tocItems?: { label: string; href: string; active?: boolean }[];
}

export function ArticleLayout({
  headline,
  subheadline,
  breadcrumbs,
  children,
  tocItems,
}: ArticleLayoutProps) {
  return (
    <div>
      <PillarHero
        headline={headline}
        subheadline={subheadline}
        breadcrumbs={breadcrumbs}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex gap-12">
          {tocItems && (
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24">
                <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-4">
                  In this guide
                </p>
                <nav className="space-y-1 border-l border-stone">
                  {tocItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`block pl-4 py-1.5 text-sm transition-colors border-l-2 -ml-px ${
                        item.active
                          ? "border-teal text-teal font-medium"
                          : "border-transparent text-warm-gray hover:text-charcoal hover:border-stone"
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}
          <article className="flex-1 min-w-0 max-w-3xl">
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}
