import Image from "next/image";
import { Quote, UserRound } from "lucide-react";
import type { ExecutiveProfile } from "@/data/leadership";

interface ExecutiveProfileCardProps {
  profile: ExecutiveProfile;
  featured?: boolean;
}

export function ExecutiveProfileCard({
  profile,
  featured = false,
}: ExecutiveProfileCardProps) {
  return (
    <article
      className={`flex flex-col bg-white border border-[#E2E8F0] rounded-sm overflow-hidden transition-colors hover:border-[#2F5F91] ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      {/* Portrait Image or Neutral Corporate Silhouette Placeholder */}
      {profile.photoPath ? (
        <div
          className={`relative bg-white overflow-hidden border-b lg:border-b-0 ${
            featured
              ? "w-full aspect-[7/8] lg:w-[320px] lg:shrink-0 lg:border-r border-[#E2E8F0]"
              : "w-full aspect-[7/8] border-b border-[#E2E8F0]"
          }`}
        >
          <Image
            src={profile.photoPath}
            alt={profile.photoAlt ?? profile.namePlaceholder}
            fill
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 320px"
                : "(max-width: 768px) 100vw, 560px"
            }
            className="object-contain object-center"
            priority={featured}
          />
        </div>
      ) : (
        <div
          className={`relative bg-[#102B4C] text-white flex flex-col items-center justify-center p-8 border-b lg:border-b-0 ${
            featured
              ? "lg:w-72 lg:shrink-0 lg:border-r border-[#173B65]"
              : "h-48 border-b border-[#E2E8F0]"
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative w-20 h-20 rounded-sm bg-[#0B1F3A] border border-[#2F5F91] flex items-center justify-center">
            <UserRound className="w-9 h-9 text-slate-300" strokeWidth={1.5} />
          </div>
          <span className="relative mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-slate-300">
            Profile Photo Placeholder
          </span>
        </div>
      )}

      {/* Profile Content */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.15em] bg-[#F1F5F9] text-[#173B65] rounded-sm">
            {profile.tierLabel}
          </span>
          <span className="text-[11px] font-medium text-[#64748B]">
            {profile.entity}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
          {profile.namePlaceholder}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#2F5F91]">
          {profile.positionTitle}
        </p>

        <p className="mt-4 text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
          {profile.mandatePlaceholder}
        </p>

        {profile.executiveQuote && (
          <blockquote className="mt-5 bg-[#F1F5F9] border-l-2 border-[#173B65] rounded-r-sm p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#173B65] mb-2">
              <Quote className="w-3.5 h-3.5 text-[#2F5F91]" />
              <span>President Director&apos;s Message</span>
            </div>
            <p className="text-sm text-[#0B1F3A] leading-relaxed italic">
              &ldquo;{profile.executiveQuote}&rdquo;
            </p>
          </blockquote>
        )}

        {profile.credentialsPlaceholder && (
          <div className="mt-auto pt-4 mt-5 border-t border-[#F1F5F9]">
            <p className="text-xs text-[#64748B] italic">
              {profile.credentialsPlaceholder}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
