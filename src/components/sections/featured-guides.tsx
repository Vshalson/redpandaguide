"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    category: "Visa Guide",
    title: "The Complete Guide to Chinese Student Visas",
    description: "X1 vs X2, step-by-step applications, required documents, timelines, fees, and the exact mistakes that get applications rejected. Written from a failed first attempt.",
    href: "/visa-guide/",
    size: "large",
  },
  {
    category: "HSK Guide",
    title: "What the HSK Levels Actually Mean",
    description: "What each level lets you do in real life, how long each one realistically takes, and which level you need before enrolling in China.",
    href: "/learn-chinese/hsk-guide/",
    size: "small",
  },
  {
    category: "Cities",
    title: "Choosing Your City — Honestly",
    description: "Eight Chinese cities compared on rent, language environment, school quality, and expat density. Includes the cities most guides skip.",
    href: "/cities/",
    size: "small",
  },
];

export function FeaturedGuides() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-parchment" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-3">
            Start Here
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            The three guides most people need first.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Large card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:row-span-2"
          >
            <Link
              href={guides[0].href}
              className="group flex flex-col h-full rounded-lg bg-cream p-8 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <span className="inline-block self-start rounded-full bg-teal/10 px-3 py-1 text-xs font-medium text-teal mb-6">
                {guides[0].category}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mb-4 group-hover:text-teal transition-colors">
                {guides[0].title}
              </h3>
              <p className="text-warm-gray leading-relaxed mb-6 flex-1">
                {guides[0].description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-teal">
                Read guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>

          {/* Small cards */}
          {guides.slice(1).map((guide, i) => (
            <motion.div
              key={guide.href}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.2 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={guide.href}
                className="group flex flex-col h-full rounded-lg bg-cream p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <span className="inline-block self-start rounded-full bg-stone/50 px-3 py-1 text-xs font-medium text-warm-gray mb-4">
                  {guide.category}
                </span>
                <h3 className="font-serif text-xl text-charcoal mb-2 group-hover:text-teal transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-warm-gray leading-relaxed mb-4 flex-1">
                  {guide.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-teal">
                  Read guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
