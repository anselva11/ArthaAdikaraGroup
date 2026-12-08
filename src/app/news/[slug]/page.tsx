import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, FileText } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <>
      <section className="bg-[#0B1F3A] text-white border-b border-[#173B65] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News &amp; Updates</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] bg-[#173B65] text-white rounded-sm">
              {article.category}
            </span>
            <span className="text-xs font-mono text-slate-300">
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.18] text-white">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#2F5F91]" />
              <span>{article.publishedLabel}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#2F5F91]" />
              <span>{article.entity}</span>
            </span>
          </div>
        </div>
      </section>

      <article className="bg-white py-14 sm:py-18 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg font-medium text-[#0B1F3A] leading-relaxed pb-8 border-b border-[#E2E8F0]">
            {article.summary}
          </p>

          <div className="mt-8 space-y-6 text-[15.5px] text-[#64748B] leading-[1.8]">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="bg-[#F1F5F9] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
            More Group Updates
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="bg-white border border-[#E2E8F0] rounded-sm p-6 hover:border-[#2F5F91] transition-colors"
              >
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2F5F91]">
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#64748B] line-clamp-2">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
