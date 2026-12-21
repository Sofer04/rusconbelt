import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NEWS_ITEMS } from '@/data/company';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Новости компании',
  description: 'Новости ООО «Русконбельт»: выставки АГРОПРОДМАШ, RosUpack, складские поступления и развитие сервиса.',
};

export default function NewsListPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'О компании', href: '/o-kompanii' },
            { label: 'Новости' },
          ]}
        />

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Новости компании
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Участие в профильных выставках, обновления складской программы и сервисные события.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.slug}
              className="surface-card group flex flex-col overflow-hidden transition-colors hover:border-slate-400"
            >
              <Link href={`/novosti/${item.slug}`} className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={assetPath(item.image)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <time dateTime={item.date} className="font-mono">{item.displayDate}</time>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    {item.tag}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900">
                  <Link href={`/novosti/${item.slug}`} className="hover:text-[#006FAE]">
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                <Link
                  href={`/novosti/${item.slug}`}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[#006FAE]"
                >
                  Читать публикацию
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
