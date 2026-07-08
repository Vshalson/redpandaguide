"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { RedPandaMascot } from "@/components/ui/red-panda-mascot";

export function HeroHome() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-start pt-12 sm:pt-20 lg:pt-32 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/china-map.png"
          alt="Background: Student studying on the Great Wall"
          className="w-full h-full object-cover"
        />
        {/* Extremely subtle left-side overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/40 via-ivory/10 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl text-left"
        >
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="space-y-6"
            >
              <h1 className="font-inter text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] text-charcoal/90 font-semibold tracking-tight"
              >
                Learn Chinese in China.{" "}
                <em className="italic font-serif font-normal"
                >
                  No Fluff.
                </em>
              </h1>
              <p className="font-inter text-base sm:text-lg text-charcoal/80 max-w-lg leading-relaxed font-medium"
              >
                Real cost breakdowns, honest school comparisons, and a step-by-step visa guide —
                built by someone living through it in Guangzhou, not writing about it from a distance.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6"
            >
              <Link
                href="/get-matched/"
                className="inline-flex items-center gap-2 rounded-md bg-teal px-6 py-3 text-base font-semibold text-ivory hover:bg-deep-ink transition-all hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                Find the right school for you
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/visa-guide/"
                className="inline-flex items-center gap-2 text-base font-semibold text-charcoal/70 hover:text-teal transition-colors group"
              >
                Start with the visa guide
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Rusty waving from the right */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute right-4 bottom-8 hidden lg:block sm:right-10 lg:right-16"
          aria-hidden
        >
          <RedPandaMascot mood="wave" className="h-40 w-40 drop-shadow-md" />
        </motion.div>
      </div>
    </section>
  );
}
