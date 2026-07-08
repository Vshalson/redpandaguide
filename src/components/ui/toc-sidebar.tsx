"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface TocItem {
  label: string;
  href: string;
  active?: boolean;
}

interface TocSidebarProps {
  items: TocItem[];
  title?: string;
}

export function TocSidebar({ items, title = "In this guide" }: TocSidebarProps) {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24">
        <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-4">
          {title}
        </p>
        <nav className="space-y-1 border-l border-stone">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block pl-4 py-1.5 text-sm transition-colors border-l-2 -ml-px",
                item.active
                  ? "border-teal text-teal font-medium"
                  : "border-transparent text-warm-gray hover:text-charcoal hover:border-stone"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
