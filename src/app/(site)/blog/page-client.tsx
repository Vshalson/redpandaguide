"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "What I Wish I Knew Before Applying for My X2 Visa",
    excerpt: "The paperwork nobody warns you about — and the form I missed that nearly killed my application.",
    date: "March 15, 2026",
    readTime: "6 min read",
    href: "/blog/what-i-wish-i-knew-x2-visa/",
    category: "Visa",
  },
  {
    title: "Guangzhou vs Chengdu: A Student's Honest Comparison",
    excerpt: "Two cities, two very different study environments. Here's what actually matters when you're choosing.",
    date: "February 28, 2026",
    readTime: "8 min read",
    href: "/blog/guangzhou-vs-chengdu/",
    category: "Cities",
  },
  {
    title: "How I Passed HSK 4 in 8 Months",
    excerpt: "The schedule that worked, the resources that didn't, and the habit I almost quit three times.",
    date: "January 10, 2026",
    readTime: "5 min read",
    href: "/blog/hsk-4-eight-months/",
    category: "Learning",
  },
  {
    title: "The True Cost of Living in Foshan as a Student",
    excerpt: "Every yuan I spent in my first six months, broken down by category.",
    date: "December 5, 2025",
    readTime: "7 min read",
    href: "/blog/cost-of-living-foshan/",
    category: "Cost & Budget",
  },
];

export default function BlogIndexPage() {
  return (
    <div>
      <section className="pt-16 pb-12 lg:pt-24 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-3">
              Blog
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-6">
              Notes from Guangzhou
            </h1>
            <p className="text-lg text-warm-gray max-w-xl">
              What I learned, what I got wrong, and what it actually cost.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <motion.div
                key={post.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={post.href} className="group block">
                  <div className="aspect-[16/9] rounded-lg bg-stone/30 mb-4 overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-br from-stone/40 to-cream group-hover:scale-[1.02] transition-transform duration-500" />
                  </div>
                  <div className="flex items-center gap-3 text-xs text-pale-ash mb-2">
                    <span className="rounded-full bg-stone/40 px-2 py-0.5 text-warm-gray">{post.category}</span>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl text-charcoal mb-2 group-hover:text-teal transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-warm-gray leading-relaxed mb-3">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-teal">
                    Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
