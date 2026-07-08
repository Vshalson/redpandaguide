"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TimelineItem {
  label: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative my-10">
      {/* Desktop horizontal */}
      <div className="hidden md:block">
        <div className="flex items-start justify-between relative">
          {/* Connector line */}
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-stone" />
          <motion.div
            className="absolute top-4 left-0 h-0.5 bg-teal"
            initial={{ width: "0%" }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />

          {items.map((item, i) => (
            <motion.div
              key={i}
              className="relative flex flex-col items-center text-center"
              style={{ width: `${100 / items.length}%` }}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="z-10 w-8 h-8 rounded-full bg-cream border-2 border-teal flex items-center justify-center mb-3">
                <span className="text-xs font-medium text-teal">{i + 1}</span>
              </div>
              <p className="text-sm font-medium text-charcoal mb-1">{item.label}</p>
              <p className="text-xs text-warm-gray max-w-[140px]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile vertical */}
      <div className="md:hidden space-y-6 relative pl-8">
        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-stone" />
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="relative"
            initial={{ opacity: 0, x: -12 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -left-[21px] top-0.5 w-5 h-5 rounded-full bg-cream border-2 border-teal flex items-center justify-center">
              <span className="text-[10px] font-medium text-teal">{i + 1}</span>
            </div>
            <p className="text-sm font-medium text-charcoal">{item.label}</p>
            <p className="text-xs text-warm-gray mt-1">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
