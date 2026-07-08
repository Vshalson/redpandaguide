"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, BookOpen, Plane, Stamp, MapPin, HeartHandshake } from "lucide-react";
import { RedPandaMascot } from "@/components/ui/red-panda-mascot";

const steps = [
  {
    number: "01",
    title: "Why Learn Chinese?",
    description: "The real advantages, the real difficulty level, and why most people underestimate both.",
    href: "/learn-chinese/",
    Icon: Sparkles,
  },
  {
    number: "02",
    title: "How to Learn",
    description: "Online, in-person, group class, or 1-on-1 tutor — what each one actually costs.",
    href: "/learn-chinese/online-vs-in-person/",
    Icon: BookOpen,
  },
  {
    number: "03",
    title: "Why Study in China?",
    description: "The immersion advantage is real. So is the culture shock and the bureaucracy.",
    href: "/study-in-china/",
    Icon: Plane,
  },
  {
    number: "04",
    title: "Understanding Visas",
    description: "X1 vs X2 — when you need each one and the mistakes that kill applications.",
    href: "/visa-guide/",
    Icon: Stamp,
  },
  {
    number: "05",
    title: "Picking a City",
    description: "Guangzhou, Chengdu, Shanghai, Beijing — compared honestly on cost and immersion.",
    href: "/cities/",
    Icon: MapPin,
  },
  {
    number: "06",
    title: "Get Matched",
    description: "Tell me your level and budget. I'll tell you which school fits — and which don't.",
    href: "/get-matched/",
    Icon: HeartHandshake,
  },
];

function StepCard({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const { Icon } = step;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center text-center"
    >
      <Link href={step.href} className="group block w-full">
        <div
          className={`relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 transition-all duration-500 group-hover:-translate-y-1 ${
            isInView ? "border-teal bg-cream text-teal shadow-sm" : "border-stone bg-cream text-pale-ash"
          } group-hover:border-teal group-hover:text-teal group-hover:shadow-md`}
        >
          <Icon className="h-7 w-7" strokeWidth={1.75} />
          <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-terra text-[10px] font-semibold text-ivory shadow-sm">
            {step.number}
          </span>
        </div>
        <h3 className="mt-4 font-serif text-lg text-charcoal transition-colors group-hover:text-teal">
          {step.title}
        </h3>
        <p className="mt-1.5 text-sm text-warm-gray leading-relaxed">{step.description}</p>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-teal opacity-0 transition-opacity group-hover:opacity-100">
          Explore <ArrowRight className="h-3 w-3" />
        </span>
      </Link>
    </motion.div>
  );
}

function MobileStep({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const { Icon } = step;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={step.href} className="group flex items-start gap-4">
        <div
          className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 transition-colors duration-500 ${
            isInView ? "border-teal bg-cream text-teal" : "border-stone bg-cream text-pale-ash"
          } group-hover:border-teal`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
          <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-terra text-[9px] font-semibold text-ivory">
            {step.number}
          </span>
        </div>
        <div className="pt-1">
          <h3 className="font-serif text-lg text-charcoal transition-colors group-hover:text-teal">
            {step.title}
          </h3>
          <p className="mt-1 text-sm text-warm-gray">{step.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}

export function JourneyFlow() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-cream">
      <div className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full bg-terra/5" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-teal/5" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-stone bg-ivory px-3 py-1 text-xs font-medium text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-terra" /> The path
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-charcoal">Six Steps. No Shortcuts.</h2>
          <p className="mt-3 text-warm-gray">Here&apos;s the order that actually makes sense.</p>
        </motion.div>

        {/* Desktop: horizontal flow */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Straight connector behind the nodes */}
            <div className="absolute left-[8.33%] right-[8.33%] top-8 h-0.5 bg-stone" aria-hidden />
            <motion.div
              ref={lineRef}
              className="absolute left-[8.33%] top-8 h-0.5 origin-left bg-gradient-to-r from-terra via-teal to-teal"
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={lineInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: "83.33%" }}
            />
            <div className="relative grid grid-cols-6 gap-4">
              {steps.map((step, i) => (
                <StepCard key={step.number} step={step} index={i} />
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-warm-gray">
            <RedPandaMascot mood="point" className="h-16 w-16" />
            <p className="max-w-xs">
              <span className="font-medium text-charcoal">Rusty</span> will walk you through each step — no detours.
            </p>
          </div>
        </div>

        {/* Mobile: vertical stepper */}
        <div className="space-y-5 lg:hidden">
          {steps.map((step, i) => (
            <MobileStep key={step.number} step={step} index={i} />
          ))}
          <div className="mt-6 flex items-center gap-3">
            <RedPandaMascot mood="point" className="h-14 w-14" />
            <p className="text-sm text-warm-gray">
              <span className="font-medium text-charcoal">Rusty</span> walks you through each step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}