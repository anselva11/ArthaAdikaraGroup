import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, FileText, Info } from "lucide-react";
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

          {article.subtitle && (
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
              {article.subtitle}
            </p>
          )}

          <h1 className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.18] text-white">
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <p className="text-lg font-medium text-[#0B1F3A] leading-relaxed pb-8 border-b border-[#E2E8F0]">
            {article.summary}
          </p>

          {/* Opening Letter / Body */}
          <div className="space-y-5 text-[15.5px] text-[#64748B] leading-[1.8]">
            {article.salutation && (
              <p className="font-semibold text-[#0B1F3A]">
                {article.salutation}
              </p>
            )}
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Executive Signatories if present */}
          {article.signatories && article.signatories.length > 0 && (
            <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173B65]">
                Hormat kami,
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {article.signatories.map((sig) => (
                  <div
                    key={sig.name}
                    className="bg-white border border-[#E2E8F0] rounded-sm p-4"
                  >
                    <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                      {sig.name}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">{sig.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Structured Sections (Highlights, RKAP Table, Partnerships, Philanthropy) */}
          {article.sections &&
            article.sections.map((section) => (
              <section
                key={section.heading}
                className="pt-8 border-t border-[#E2E8F0] space-y-5"
              >
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                  {section.heading}
                </h2>

                {section.intro && (
                  <p className="text-[15.5px] text-[#64748B] leading-[1.75]">
                    {section.intro}
                  </p>
                )}

                {section.bullets && (
                  <ul className="space-y-3.5">
                    {section.bullets.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-3 text-[15px] text-[#64748B] leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#173B65] shrink-0" />
                        <span>
                          <strong className="font-semibold text-[#0B1F3A]">
                            {item.label}:
                          </strong>{" "}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="border border-[#E2E8F0] rounded-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[640px] text-sm">
                        <thead>
                          <tr className="bg-[#0B1F3A] text-white text-xs font-semibold uppercase tracking-wider">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="py-3.5 px-4 border-b border-[#173B65]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className={
                                rIdx % 2 === 0 ? "bg-white" : "bg-[#F1F5F9]/60"
                              }
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3.5 px-4 ${
                                    cIdx === 0
                                      ? "font-medium text-[#0B1F3A]"
                                      : cIdx === 1 || cIdx === 2
                                      ? "font-mono text-[#173B65] whitespace-nowrap"
                                      : "text-[#64748B]"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                        {section.table.totalRow && (
                          <tfoot>
                            <tr className="bg-[#102B4C] text-white font-semibold">
                              {section.table.totalRow.map((cell, tIdx) => (
                                <td
                                  key={tIdx}
                                  className={`py-3.5 px-4 ${
                                    tIdx === 1 || tIdx === 2
                                      ? "font-mono whitespace-nowrap"
                                      : ""
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          </tfoot>
                        )}
                      </table>
                    </div>
                  </div>
                )}

                {section.closingNote && (
                  <p className="text-xs sm:text-sm text-[#64748B] italic">
                    {section.closingNote}
                  </p>
                )}

                {section.link && (
                  <div>
                    <Link
                      href={section.link.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#173B65] hover:text-[#0B1F3A]"
                    >
                      <span>{section.link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </section>
            ))}

          {/* Motto & Compliance Note */}
          {article.footerMotto && (
            <div className="bg-[#0B1F3A] text-white rounded-sm p-6 text-center">
              <p className="font-display text-sm sm:text-base font-semibold tracking-wide">
                {article.footerMotto}
              </p>
            </div>
          )}

          {article.complianceNote && (
            <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-sm p-5 flex items-start gap-3 text-xs text-[#64748B]">
              <Info className="w-4 h-4 mt-0.5 text-[#173B65] shrink-0" />
              <p className="leading-relaxed">{article.complianceNote}</p>
            </div>
          )}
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
