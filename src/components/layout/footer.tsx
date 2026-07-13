import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { footerNav } from "@/data/navigation";
import { ArrowRight, Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-stone bg-parchment">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo + tagline */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo/logo-120.webp"
                alt="Red Panda Guide logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-sm"
              />
              <span className="text-lg font-semibold tracking-tight text-charcoal">
                Red Panda Guide
              </span>
            </Link>
            <p className="text-sm text-warm-gray max-w-xs">
              Built by Ryan Holt — Guangzhou, China. An independent resource for students learning Mandarin through total immersion.
            </p>
          </div>

          {/* Site navigation */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-pale-ash">
                Learn
              </p>
              <ul className="space-y-2">
                {footerNav.learn.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-warm-gray hover:text-charcoal transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-pale-ash">
                Study & Visa
              </p>
              <ul className="space-y-2">
                {footerNav.study.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-warm-gray hover:text-charcoal transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {footerNav.visa.slice(0, 2).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-warm-gray hover:text-charcoal transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact + CTA */}
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-pale-ash">
                Get Help
              </p>
              <Link
                href="/get-matched/"
                className="inline-flex items-center gap-1 text-sm font-medium text-terra hover:text-charcoal transition-colors"
              >
                Find the right school for you
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-pale-ash">
                Contact
              </p>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-sm text-warm-gray hover:text-charcoal transition-colors"
              >
                {site.contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-stone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-pale-ash">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-pale-ash">
            <Link
              href="/llms.txt"
              className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
              aria-label="llms.txt: curated index of every docs page with short descriptions"
              title="llms.txt: curated index of every docs page with short descriptions"
            >
              <Bot className="w-4 h-4" />
              llms.txt
            </Link>
            <Link
              href="/llms-full.txt"
              className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors"
              aria-label="llms-full.txt: every docs page concatenated into a single Markdown file"
              title="llms-full.txt: every docs page concatenated into a single Markdown file"
            >
              <Bot className="w-4 h-4" />
              llms-full.txt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
