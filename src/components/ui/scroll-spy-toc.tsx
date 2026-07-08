"use client";

import { useEffect, useState } from "react";

interface TocItem {
  label: string;
  href: string;
}

interface ScrollSpyTOCProps {
  items: TocItem[];
}

export function ScrollSpyTOC({ items }: ScrollSpyTOCProps) {
  const [activeId, setActiveId] = useState(items[0]?.href.replace("#", "") || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    for (const item of items) {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24">
        <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-4">
          In this guide
        </p>
        <nav className="space-y-1 border-l border-stone">
          {items.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`block pl-4 py-1.5 text-sm transition-colors border-l-2 -ml-px ${
                  isActive
                    ? "border-teal text-teal font-medium"
                    : "border-transparent text-warm-gray hover:text-charcoal hover:border-stone"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
