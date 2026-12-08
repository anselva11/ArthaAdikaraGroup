import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "left",
  theme = "light",
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter
          ? "items-center text-center max-w-3xl mx-auto"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCenter ? "" : "max-w-2xl"}>
        <div
          className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${
            isDark ? "text-slate-300" : "text-[#2F5F91]"
          }`}
        >
          <span
            className={`inline-block h-[2px] w-6 ${
              isDark ? "bg-[#2F5F91]" : "bg-[#173B65]"
            }`}
          />
          <span>{eyebrow}</span>
        </div>
        <h2
          className={`mt-3 font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.18] ${
            isDark ? "text-white" : "text-[#0B1F3A]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-[15px] sm:text-base leading-relaxed ${
              isDark ? "text-slate-300" : "text-[#64748B]"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && !isCenter && (
        <Link
          href={actionHref}
          className={`group inline-flex items-center gap-2 text-sm font-semibold tracking-tight shrink-0 transition-colors ${
            isDark
              ? "text-white hover:text-slate-200"
              : "text-[#173B65] hover:text-[#0B1F3A]"
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
