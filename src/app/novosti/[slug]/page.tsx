import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_ITEMS, getNewsBySlug } from '@/data/company';
import { getCategoryBySlug } from '@/data/categories';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export function generateStaticParams() {
  return NEWS_ITEMS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return {};
  return { title: item.title, description: item.summary };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) notFound();

  const relatedCat = item.relatedCategorySlug ? getCategoryBySlug(item.relatedCategorySlug) : undefined;

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page max-w-4xl">
        <Breadcrumbs
          items={[
            { label: 'О компании', href: '/o-kompanii' },
            { label: 'Новости', href: '/novosti' },
            { label: item.title },
          ]}
        />

        <article className="rounded-lg border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <time dateTime={item.date} className="font-mono">{item.displayDate}</time>
            <span className="rounded bg-[#EBF4F9] px-2.5 py-0.5 font-semibold text-[#075683]">
              {item.tag}
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {item.title}
          </h1>
          <div className="mt-6 overflow-hidden rounded-md bg-slate-100">
            <img src={assetPath(item.image)} alt={item.title} className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-700">
            {item.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {relatedCat && (
            <div className="mt-8 rounded-md border border-slate-200 bg-[#F4F8FB] p-4 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500">Связанный раздел каталога</p>
                <p className="text-base font-bold text-slate-900">{relatedCat.title}</p>
              </div>
              <Link
                href={`/produktsiya/${relatedCat.slug}`}
                className="btn-primary mt-3 text-sm sm:mt-0"
              >
                Открыть раздел
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          <div className="mt-8 border-t border-slate-200 pt-5">
            <Link href="/novosti" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#006FAE]">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Ко всем новостям
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
