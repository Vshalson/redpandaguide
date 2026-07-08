"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PillarHeroProps {
  headline: string;
  subheadline: string;
  breadcrumbs: BreadcrumbItem[];
  background?: "clean" | "texture" | "image";
}

export function PillarHero({
  headline,
  subheadline,
  breadcrumbs,
  background = "clean",
}: PillarHeroProps) {
  return (
    <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-28"
    >
      {background === "texture" && (
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #1E1C17 1px, transparent 1px), linear-gradient(to bottom, #1E1C17 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-sm text-pale-ash mb-8"
          aria-label="Breadcrumb"
        >
          {breadcrumbs.map((crumb, i) => (
            <div key={crumb.label} className="flex items-center gap-2"
            >
              {i > 0 && <ChevronRight className="w-3 h-3" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-warm-gray transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-warm-gray">{crumb.label}</span>
              )}
            </div>
          ))}
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-6"
          >
            {headline}
          </h1>
          <p className="text-lg text-warm-gray leading-relaxed"
          >
            {subheadline}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
