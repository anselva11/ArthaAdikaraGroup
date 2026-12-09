"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { NAVIGATION_ITEMS, SITE_CONFIG } from "@/data/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      {/* Top corporate utility bar */}
      <div className="bg-[#0B1F3A] text-white border-b border-[#173B65]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] tracking-wide">
          <span className="text-slate-200 font-medium truncate">
            Indonesian Diversified Family-Owned Business Group
          </span>
          <span className="hidden sm:inline text-slate-300 font-medium">
            {SITE_CONFIG.tagline}
          </span>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4">
          <BrandLogo variant="dark" size="md" />

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-1.5 2xl:px-2.5 py-2 text-[12px] 2xl:text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#0B1F3A] font-semibold"
                      : "text-[#64748B] hover:text-[#0B1F3A]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1.5 right-1.5 2xl:left-2.5 2xl:right-2.5 -bottom-[22px] h-[2px] bg-[#0B1F3A]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Compact tablet/desktop secondary CTA & mobile trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/businesses"
              className="hidden sm:inline-flex xl:hidden items-center px-3.5 py-2 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors"
            >
              Our Businesses
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#E2E8F0] text-[#0B1F3A] hover:bg-[#F1F5F9] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-t border-[#E2E8F0] bg-white"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-[#F1F5F9]"
            >
              {NAVIGATION_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`py-3 text-sm font-medium transition-colors flex items-center justify-between ${
                      active
                        ? "text-[#0B1F3A] font-semibold"
                        : "text-[#64748B] hover:text-[#0B1F3A]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#173B65]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
