"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ThumbsUp, ThumbsDown } from "lucide-react";
import { PillarHero } from "@/components/sections/pillar-hero";
import { RedPandaMascot } from "@/components/ui/red-panda-mascot";
import { categories, faqs } from "@/data/faqs";

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [helpful, setHelpful] = useState<Record<number, boolean | null>>({});

  const filtered = activeCategory === "All" ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <div>
      <PillarHero
        headline="Frequently Asked Questions"
        subheadline="Real answers to the questions I had before I moved to China."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-8 hidden justify-end lg:flex">
          <RedPandaMascot mood="think" className="h-16 w-16" aria-hidden />
        </div>
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-teal text-ivory"
                  : "bg-cream text-warm-gray hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Questions */}
        <div className="space-y-3">
          {filtered.map((faq, i) => (
            <div key={i} className="rounded-lg border border-stone bg-cream overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-charcoal pr-4">{faq.q}</span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-warm-gray shrink-0" />
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className="text-warm-gray leading-relaxed mb-4">{faq.a}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-pale-ash">Was this helpful?</span>
                        <button
                          onClick={() => setHelpful((prev) => ({ ...prev, [i]: true }))}
                          className={`p-1.5 rounded transition-colors ${
                            helpful[i] === true ? "bg-teal/10 text-teal" : "text-pale-ash hover:text-warm-gray"
                          }`}
                        >
                          <ThumbsUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setHelpful((prev) => ({ ...prev, [i]: false }))}
                          className={`p-1.5 rounded transition-colors ${
                            helpful[i] === false ? "bg-rose/10 text-rose" : "text-pale-ash hover:text-warm-gray"
                          }`}
                        >
                          <ThumbsDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
