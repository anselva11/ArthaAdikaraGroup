"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, FileText } from "lucide-react";
import {
  NEWS_ARTICLES,
  NEWS_CATEGORIES,
  type NewsCategory,
} from "@/data/news";

export function NewsListClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | NewsCategory>(
    "All"
  );

  const filteredArticles =
    selectedCategory === "All"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter corporate news by category"
        className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E2E8F0]"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm border transition-colors ${
            selectedCategory === "All"
              ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
              : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#2F5F91] hover:text-[#0B1F3A]"
          }`}
        >
          All Updates ({NEWS_ARTICLES.length})
        </button>
        {NEWS_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm border transition-colors ${
                active
                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                  : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#2F5F91] hover:text-[#0B1F3A]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col bg-white border border-[#E2E8F0] rounded-sm p-6 transition-all duration-300 hover:border-[#2F5F91] hover:shadow-[0_12px_28px_-12px_rgba(11,31,58,0.12)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] bg-[#F1F5F9] text-[#173B65] rounded-sm">
                {article.category}
              </span>
              <span className="text-[11px] font-mono text-[#64748B]">
                {article.readTime}
              </span>
            </div>

            <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A] leading-snug group-hover:text-[#173B65] transition-colors">
              <Link href={`/news/${article.slug}`}>{article.title}</Link>
            </h3>

            <p className="mt-3 text-sm text-[#64748B] leading-relaxed flex-1">
              {article.summary}
            </p>

            <div className="mt-6 pt-4 border-t border-[#F1F5F9] space-y-3">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2F5F91]" />
                  <span>{article.publishedLabel}</span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1F3A] truncate">
                  <FileText className="w-3.5 h-3.5 text-[#2F5F91] shrink-0" />
                  <span className="truncate">{article.entity}</span>
                </span>
                <Link
                  href={`/news/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#173B65] hover:text-[#0B1F3A] shrink-0"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
