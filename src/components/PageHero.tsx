import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#0B1F3A] text-white overflow-hidden border-b border-[#173B65]">
      {/* Architectural blueprint grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/40 via-[#102B4C]/65 to-[#0B1F3A]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-slate-300">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li className="text-white font-medium">{breadcrumbLabel}</li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
            <span className="inline-block h-[2px] w-6 bg-[#2F5F91]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.12] text-white">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
