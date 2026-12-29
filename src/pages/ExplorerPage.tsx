import { ArrowLeft, ArrowUpRight, BookOpen, Clock, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MediaFrame } from '../components/ui/MediaFrame';
import { useRouter } from '../context/useRouter';
import { TECH_ARTICLES, getArticleBySlug } from '../data';
import type { ExplorerCategory, TechArticle } from '../types/content';

const EXPLORER_CATEGORIES: Array<'All' | ExplorerCategory> = [
  'All',
  'Artificial Intelligence',
  'Semiconductor & Chips',
  'Computer Architecture',
  'Robotics',
  'Quantum Computing',
  'Future Technologies',
];

function ArticleReadingRoom({ article }: { article: TechArticle }) {
  const { navigate } = useRouter();
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.slug]);

  const related = TECH_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-40 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#cfd5de] via-[#c8ced8] to-[#d8dce3] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/explorer')}
          className="inline-flex items-center gap-2 rounded-full border border-[#c8ced8]/20 bg-[#111216]/65 px-4 py-2 text-xs font-medium text-[#9399a6] transition-colors hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Tech Explorer</span>
        </button>

        {/* Masthead Header */}
        <header className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[#d8dce3]">
            <span>{article.issueNumber}</span>
            <span className="text-[#c8ced8]/35">/</span>
            <span className="text-[#c8ced8]">{article.category}</span>
            <span className="text-[#c8ced8]/35">/</span>
            <span className="text-[#9399a6]">{article.publishedAt}</span>
            <span className="text-[#c8ced8]/35">/</span>
            <span className="inline-flex items-center gap-1 text-[#9399a6]">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[#f5f6f8] sm:text-5xl">
            {article.title}{' '}
            {article.italicAccent && (
              <span className="block font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
                {article.italicAccent}
              </span>
            )}
          </h1>

          <p className="text-base leading-relaxed text-[#9399a6] sm:text-lg">
            {article.excerpt}
          </p>

          <div className="flex items-center justify-between border-y border-[#c8ced8]/14 py-3 text-xs text-[#9399a6]">
            <span>By {article.authorLabel}</span>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#c8ced8]/18 bg-[#0c0d10] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#c8ced8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="mt-8">
          <MediaFrame
            asset={article.coverImage}
            aspectClass="aspect-[16/9] rounded-[24px] border border-[#c8ced8]/16"
            hoverZoom={false}
            priority
          />
          {article.coverImage.caption && (
            <p className="mt-2.5 font-mono-tech text-[11px] text-[#9399a6]">
              {article.coverImage.caption}
            </p>
          )}
        </div>

        {/* Key Takeaways Box */}
        <div className="nx-surface mt-10 rounded-2xl p-6">
          <div className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Key Architectural Takeaways</span>
          </div>
          <ul className="space-y-2.5">
            {article.keyTakeaways.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#f5f6f8]/90"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8dce3]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Longform Editorial Sections */}
        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f5f6f8]">
                {section.heading}
              </h2>
              <div className="space-y-4 text-base leading-[1.78] text-[#9399a6] sm:text-[17px]">
                {section.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              {section.pullQuote && (
                <blockquote className="my-6 border-l-2 border-[#d8dce3] bg-[#0c0d10]/70 py-4 pr-5 pl-6 font-editorial text-2xl leading-snug italic text-[#f5f6f8]">
                  &ldquo;{section.pullQuote}&rdquo;
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Related Dispatches */}
        <div className="mt-16 border-t border-[#c8ced8]/14 pt-10">
          <h2 className="font-display text-2xl font-semibold text-[#f5f6f8]">
            Continue in <span className="font-editorial italic text-[#c8ced8]">Tech Explorer</span>
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate(`/explorer/${item.slug}`)}
                className="group nx-surface flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#d8dce3]/40"
              >
                <MediaFrame
                  asset={item.coverImage}
                  aspectClass="aspect-[16/9]"
                  topRightTag={item.category}
                />
                <div className="p-5">
                  <span className="font-mono-tech text-[10px] text-[#d8dce3]">
                    {item.issueNumber} · {item.readTime}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#f5f6f8]">
                    {item.title}{' '}
                    {item.italicAccent && (
                      <span className="font-editorial italic text-[#c8ced8]">
                        {item.italicAccent}
                      </span>
                    )}
                  </h3>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#d8dce3]">
                    <span>Read Monograph</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

export function ExplorerPage({ slug }: { slug: string | null }) {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ExplorerCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    return TECH_ARTICLES.filter((article) => {
      const catMatch =
        selectedCategory === 'All' || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const queryMatch =
        !q ||
        [
          article.title,
          article.italicAccent ?? '',
          article.excerpt,
          article.category,
          ...article.tags,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchQuery]);

  const detailArticle = slug ? getArticleBySlug(slug) : undefined;
  if (detailArticle) {
    return <ArticleReadingRoom key={detailArticle.slug} article={detailArticle} />;
  }

  const featuredArticle = TECH_ARTICLES[0];

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Masthead */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#d8dce3] uppercase">
            <span className="h-px w-6 bg-[#d8dce3]/50" />
            <span>NEXORA // TECH EXPLORER</span>
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#f5f6f8] sm:text-5xl">
            Dispatches on intelligence,{' '}
            <span className="font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
              silicon & emerging computation.
            </span>
          </h1>
          <p className="text-base leading-relaxed text-[#9399a6]">
            An independent technology publication tracking breakthroughs in semiconductor physics, hardware architecture, robotics, quantum systems, and next-generation compute.
          </p>
        </div>

        {/* Featured Discovery */}
        <article
          onClick={() => navigate(`/explorer/${featuredArticle.slug}`)}
          className="group nx-surface-elevated mt-10 grid cursor-pointer overflow-hidden rounded-[28px] transition-all hover:border-[#d8dce3]/45 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <MediaFrame
              asset={featuredArticle.coverImage}
              aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto"
              priority
              topRightTag="FEATURED DISCOVERY"
            />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] text-[#d8dce3]">
                <span>{featuredArticle.issueNumber}</span>
                <span>·</span>
                <span className="text-[#c8ced8]">{featuredArticle.category}</span>
                <span>·</span>
                <span className="text-[#9399a6]">{featuredArticle.readTime}</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#f5f6f8] sm:text-3xl">
                {featuredArticle.title}{' '}
                {featuredArticle.italicAccent && (
                  <span className="block font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
                    {featuredArticle.italicAccent}
                  </span>
                )}
              </h2>
              <p className="text-sm leading-relaxed text-[#9399a6]">
                {featuredArticle.excerpt}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#c8ced8]/14 pt-5 text-xs">
              <span className="text-[#9399a6]">{featuredArticle.publishedAt}</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#d8dce3]">
                <span>Read Monograph</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </article>

        {/* Category Filters & Search */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#c8ced8]/14 bg-[#0c0d10]/80 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {EXPLORER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#d8dce3]/60 bg-[#1a1c22] text-[#f5f6f8]'
                      : 'border-[#c8ced8]/15 bg-[#060608]/70 text-[#9399a6] hover:text-[#f5f6f8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9399a6]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dispatches..."
              aria-label="Search Tech Explorer articles"
              className="w-full rounded-xl border border-[#c8ced8]/18 bg-[#060608] py-2 pr-3 pl-9 text-xs text-[#f5f6f8] placeholder-[#9399a6]/60 focus:border-[#d8dce3] focus:outline-none"
            />
          </div>
        </div>

        {/* Editorial Article Grid */}
        {filteredArticles.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#c8ced8]/14 bg-[#0c0d10]/60 py-16 text-center">
            <p className="text-sm text-[#f5f6f8]">
              No editorial articles match this filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-[#d8dce3] hover:underline"
            >
              Show All Disciplines
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => navigate(`/explorer/${article.slug}`)}
                className="group nx-surface flex cursor-pointer flex-col overflow-hidden rounded-[22px] transition-all hover:border-[#d8dce3]/40"
              >
                <MediaFrame
                  asset={article.coverImage}
                  aspectClass="aspect-[16/10]"
                  topRightTag={article.category}
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#d8dce3]">
                      <span>{article.issueNumber}</span>
                      <span className="text-[#9399a6]">{article.publishedAt}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#f5f6f8] group-hover:text-[#c8ced8]">
                      {article.title}{' '}
                      {article.italicAccent && (
                        <span className="font-editorial italic text-[#c8ced8]">
                          {article.italicAccent}
                        </span>
                      )}
                    </h3>
                    <p className="line-clamp-3 text-xs leading-relaxed text-[#9399a6] sm:text-sm">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#c8ced8]/12 pt-4 text-xs">
                    <span className="text-[#9399a6]">{article.readTime}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#f5f6f8] group-hover:text-[#d8dce3]">
                      <span>Read More</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
