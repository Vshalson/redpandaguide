"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ArrowRight } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-stone/50 bg-parchment/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) => {
              const isActive = pathname.startsWith(item.href) && item.href !== "/";
              const hasChildren = item.children && item.children.length > 0;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setActiveMega(item.label)}
                  onMouseLeave={() => setActiveMega(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "relative px-3 py-2 text-sm font-medium transition-colors group",
                      isActive
                        ? "text-teal"
                        : "text-warm-gray hover:text-charcoal"
                    )}
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal"
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </Link>

                  {/* Mega Menu */}
                  <AnimatePresence>
                    {hasChildren && activeMega === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                      >
                        <div className="w-[640px] rounded-lg border border-stone/60 bg-cream shadow-xl overflow-hidden">
                          <div className="grid grid-cols-2 gap-6 p-6">
                            <div className="space-y-1">
                              {item.children!.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="block rounded-md px-3 py-2 text-sm text-warm-gray hover:bg-ivory hover:text-charcoal transition-colors"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                            {item.featured && (
                              <div className="flex flex-col justify-between rounded-md bg-ivory p-4 border border-stone/40">
                                <div>
                                  <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-2">
                                    Featured
                                  </p>
                                  <p className="font-serif text-lg text-charcoal leading-snug">
                                    {item.featured.title}
                                  </p>
                                  <p className="mt-2 text-sm text-warm-gray">
                                    {item.featured.description}
                                  </p>
                                </div>
                                <Link
                                  href={item.featured.href}
                                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal hover:text-deep-ink transition-colors"
                                >
                                  Read guide
                                  <ArrowRight className="w-4 h-4" />
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/get-matched/"
              className="hidden sm:inline-flex items-center gap-1 rounded-md bg-teal px-4 py-2 text-sm font-medium text-ivory hover:bg-deep-ink transition-colors"
            >
              Get Matched
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-md text-warm-gray hover:text-charcoal transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
