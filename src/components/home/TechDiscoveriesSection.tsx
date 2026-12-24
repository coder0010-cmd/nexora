import { ArrowUpRight, Clock } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { getFeaturedArticles } from '../../data';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';

export function TechDiscoveriesSection() {
  const { navigate } = useRouter();
  const featured = getFeaturedArticles();
  const leadArticle = featured[0];
  const secondaryArticles = featured.slice(1, 4);

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // TECH EXPLORER"
          title="Technology discoveries &"
          italicAccent="architectural dispatches."
          subtitle="Editorial essays and visual briefings covering breakthroughs across artificial intelligence, semiconductor physics, quantum control, and computing systems."
          actionLabel="Read Tech Explorer"
          onAction={() => navigate('/explorer')}
        />

        {/* Lead Publication Feature */}
        {leadArticle && (
          <article
            onClick={() => navigate(`/explorer/${leadArticle.slug}`)}
            className="group nx-surface mt-12 grid cursor-pointer overflow-hidden rounded-[28px] transition-all duration-300 hover:border-[#C5AA78]/45 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <MediaFrame
                asset={leadArticle.coverImage}
                aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                topRightTag={leadArticle.category}
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5B5AA]">
                  <span className="font-mono-tech text-[#C5AA78]">
                    {leadArticle.issueNumber}
                  </span>
                  <span>·</span>
                  <span>{leadArticle.publishedAt}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#9BCBB0]" />
                    {leadArticle.readTime}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold leading-[1.2] tracking-tight text-[#F0F2E9] sm:text-3xl">
                  {leadArticle.title}{' '}
                  {leadArticle.italicAccent && (
                    <span className="block font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                      {leadArticle.italicAccent}
                    </span>
                  )}
                </h3>

                <p className="text-sm leading-relaxed text-[#A5B5AA] sm:text-[15px]">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#9BCBB0]/12 pt-5">
                <span className="font-mono-tech text-[11px] text-[#9BCBB0]">
                  {leadArticle.authorLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0F2E9] transition-colors group-hover:text-[#C5AA78]">
                  <span>Read Monograph</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Publication Cards */}
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {secondaryArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => navigate(`/explorer/${article.slug}`)}
              className="group nx-surface flex cursor-pointer flex-col overflow-hidden rounded-[22px] transition-all duration-300 hover:border-[#C5AA78]/40"
            >
              <MediaFrame
                asset={article.coverImage}
                aspectClass="aspect-[16/10]"
                topRightTag={article.category}
              />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.12em] text-[#C5AA78]">
                    <span>{article.issueNumber}</span>
                    <span className="text-[#9BCBB0]/35">/</span>
                    <span className="text-[#A5B5AA]">{article.publishedAt}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug text-[#F0F2E9] transition-colors group-hover:text-[#9BCBB0]">
                    {article.title}{' '}
                    {article.italicAccent && (
                      <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                        {article.italicAccent}
                      </span>
                    )}
                  </h3>

                  <p className="line-clamp-3 text-xs leading-relaxed text-[#A5B5AA] sm:text-sm">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#9BCBB0]/10 pt-4 text-xs">
                  <span className="text-[#A5B5AA]">{article.readTime}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#F0F2E9] group-hover:text-[#C5AA78]">
                    Read More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
