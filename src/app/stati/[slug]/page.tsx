import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '@/data/company';
import { getCategoryBySlug } from '@/data/categories';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { QuoteButton } from '@/components/forms/QuoteButton';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.summary };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedCategories = article.relatedCategorySlugs
    .map((s) => getCategoryBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page max-w-4xl">
        <Breadcrumbs
          items={[
            { label: 'О компании', href: '/o-kompanii' },
            { label: 'Статьи', href: '/stati' },
            { label: article.title },
          ]}
        />

        <article className="rounded-lg border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <time dateTime={article.date} className="font-mono">{article.displayDate}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Время чтения: {article.readTime}
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base text-slate-600">{article.summary}</p>
          <div className="mt-6 overflow-hidden rounded-md bg-slate-100">
            <img src={assetPath(article.image)} alt={article.title} className="aspect-[16/9] w-full object-cover" />
          </div>

          <div className="mt-8 space-y-6">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{section.text}</p>
              </section>
            ))}
          </div>

          {relatedCategories.length > 0 && (
            <div className="mt-10 border-t border-slate-200 pt-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                Категории каталога по теме статьи
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {relatedCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/produktsiya/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F4F8FB] px-3 py-2 text-sm font-semibold text-slate-900 hover:border-[#006FAE] hover:text-[#006FAE]"
                  >
                    {cat.shortTitle}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-md bg-[#1C1C1C] p-5 text-white sm:flex-row sm:items-center">
            <p className="text-sm text-slate-200">
              Нужна помощь инженера в подборе под параметры вашего оборудования?
            </p>
            <QuoteButton
              subject={`Консультация по теме: ${article.title}`}
              className="btn-primary shrink-0 text-sm"
            >
              Задать вопрос
            </QuoteButton>
          </div>

          <div className="mt-7">
            <Link href="/stati" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#006FAE]">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Ко всем статьям
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
