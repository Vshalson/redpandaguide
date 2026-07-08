"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "What I Wish I Knew Before Applying for My X2 Visa",
    excerpt: "The paperwork nobody warns you about — and the form I missed that nearly killed my application.",
    date: "March 15, 2026",
    readTime: "6 min read",
    href: "/blog/what-i-wish-i-knew-x2-visa/",
  },
  {
    title: "Guangzhou vs Chengdu: A Student's Honest Comparison",
    excerpt: "Two cities, two very different study environments. Here's what actually matters when you're choosing.",
    date: "February 28, 2026",
    readTime: "8 min read",
    href: "/blog/guangzhou-vs-chengdu/",
  },
  {
    title: "How I Passed HSK 4 in 8 Months",
    excerpt: "The schedule that worked, the resources that didn't, and the habit I almost quit three times.",
    date: "January 10, 2026",
    readTime: "5 min read",
    href: "/blog/hsk-4-eight-months/",
  },
];

export function LatestBlog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-parchment" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-3">
              Latest from the Blog
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What I learned, what I got wrong, and what it actually cost.
            </h2>
          </div>
          <Link
            href="/blog/"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-teal hover:text-deep-ink transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={post.href}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link href={post.href} className="group block">
                <div className="aspect-[16/9] rounded-lg bg-stone/30 mb-4 overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-br from-stone/40 to-cream group-hover:scale-[1.02] transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-3 text-xs text-pale-ash mb-2">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-serif text-xl text-charcoal mb-2 group-hover:text-teal transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-warm-gray leading-relaxed">
                  {post.excerpt}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:text-deep-ink transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
