import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { ARTICLES } from '@/data/company';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Технические статьи',
  description:
    'Практические руководства и обзоры по подбору роликовых цепей, горячей и холодной вулканизации, стыковке лент и мотор-барабанам Interroll.',
};

export default function ArticlesListPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'О компании', href: '/o-kompanii' },
            { label: 'Технические статьи' },
          ]}
        />

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Технические статьи
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Инженерные обзоры и рекомендации по эксплуатации конвейерных лент, приводных цепей и барабанных двигателей.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="surface-card group flex flex-col overflow-hidden transition-colors hover:border-slate-400"
            >
              <Link href={`/stati/${article.slug}`} className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={assetPath(article.image)}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <time dateTime={article.date} className="font-mono">{article.displayDate}</time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900">
                  <Link href={`/stati/${article.slug}`} className="hover:text-[#006FAE]">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.summary}</p>
                <Link
                  href={`/stati/${article.slug}`}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[#006FAE]"
                >
                  Читать статью
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
