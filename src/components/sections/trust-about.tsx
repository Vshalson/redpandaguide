"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function TrustAbout() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-cream" ref={ref}>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote className="font-serif text-xl sm:text-2xl text-charcoal leading-relaxed italic">
            &ldquo;I moved to Guangzhou in March 2024 with a spreadsheet, a one-way ticket, and no idea how hard it would be to open a bank account. This site is everything I wish I&rsquo;d had before I landed — cost breakdowns that include the deposit, visa guides that mention the forms nobody tells you about, and school comparisons from someone who actually sat in the classrooms. No agency pays me. No school sponsors this. Just the notes from someone still doing it.&rdquo;
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-10 w-10 rounded-full bg-stone flex items-center justify-center">
              <span className="text-sm font-medium text-charcoal">R</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-charcoal">Ryan Holt</p>
              <p className="text-xs text-warm-gray">
                Guangzhou, China · Full-time Mandarin student since March 2024
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
