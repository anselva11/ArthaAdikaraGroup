import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Subsidiary } from "@/data/subsidiaries";

interface SubsidiaryCardProps {
  subsidiary: Subsidiary;
  showFocusAreas?: boolean;
}

export function SubsidiaryCard({
  subsidiary,
  showFocusAreas = false,
}: SubsidiaryCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#E2E8F0] rounded-sm overflow-hidden transition-all duration-300 hover:border-[#2F5F91] hover:shadow-[0_14px_32px_-12px_rgba(11,31,58,0.14)]">
      {/* Sector Photography */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102B4C]">
        <Image
          src={subsidiary.imagePath}
          alt={subsidiary.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
          <span className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] bg-[#0B1F3A]/90 text-white border border-white/15 rounded-sm">
            {subsidiary.industry}
          </span>
          <span className="font-mono text-[11px] font-medium text-white/85 bg-[#0B1F3A]/75 px-2 py-0.5 rounded-sm">
            {subsidiary.ecosystemStage}
          </span>
        </div>
      </div>

      {/* Company Logo Band */}
      <div className="px-6 py-4 bg-[#F1F5F9]/60 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
        <div className="relative h-10 w-44 flex items-center">
          <Image
            src={subsidiary.logoPath}
            alt={`${subsidiary.name} logo`}
            fill
            sizes="176px"
            className="object-contain object-left"
          />
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0B1F3A]">
          {subsidiary.name}
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#2F5F91]">
          {subsidiary.tagline}
        </p>
        <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
          {subsidiary.description}
        </p>

        {showFocusAreas && (
          <ul className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-2">
            {subsidiary.keyFocusAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#0B1F3A]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[#2F5F91] shrink-0" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-[#F1F5F9]">
          <span className="text-[11px] text-[#64748B] truncate">
            {subsidiary.website.replace(/^https?:\/\//, "")}
          </span>
          <a
            href={subsidiary.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#0B1F3A] text-white rounded-sm hover:bg-[#173B65] transition-colors shrink-0"
          >
            <span>Explore Company</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
