"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { mainNav } from "@/data/navigation";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-cream border-l border-stone overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone">
              <span className="text-lg font-medium text-charcoal">
                Menu
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-md text-warm-gray hover:text-charcoal transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="px-6 py-6 space-y-2">
              {mainNav.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isExpanded = expanded === item.label;

                return (
                  <div key={item.label}>
                    {hasChildren ? (
                      <button
                        onClick={() =>
                          setExpanded(isExpanded ? null : item.label)
                        }
                        className="flex w-full items-center justify-between py-3 text-left"
                      >
                        <span className="font-serif text-2xl text-charcoal">
                          {item.label}
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-5 h-5 text-warm-gray" />
                        </motion.span>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block py-3 font-serif text-2xl text-charcoal"
                      >
                        {item.label}
                      </Link>
                    )}

                    <AnimatePresence>
                      {hasChildren && isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 pl-4 space-y-1 border-l-2 border-stone ml-2">
                            {item.children!.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={onClose}
                                className="block py-2 text-sm text-warm-gray hover:text-charcoal transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div className="px-6 pb-8">
              <Link
                href="/get-matched/"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full rounded-md bg-teal px-4 py-3 text-base font-medium text-ivory hover:bg-deep-ink transition-colors"
              >
                Get Matched
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
