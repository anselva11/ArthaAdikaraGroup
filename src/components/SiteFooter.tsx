import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAVIGATION_ITEMS, SITE_CONFIG } from "@/data/site-config";
import { SUBSIDIARIES } from "@/data/subsidiaries";

export function SiteFooter() {
  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-[#173B65]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Corporate Identity */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo variant="light" size="md" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Corporate Channels
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SITE_CONFIG.socialPlaceholders.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 border border-[#173B65] bg-[#102B4C] rounded-sm hover:border-[#2F5F91] hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Operating Subsidiaries */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              Operating Subsidiaries
            </h3>
            <ul className="mt-4 space-y-3">
              {SUBSIDIARIES.map((sub) => (
                <li key={sub.id}>
                  <a
                    href={sub.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    <span>
                      <span className="block font-medium text-slate-100 group-hover:text-white">
                        {sub.name}
                      </span>
                      <span className="block text-xs text-slate-400">
                        {sub.industry}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-400 group-hover:text-white transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#173B65] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
