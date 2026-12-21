import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/industries';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Отрасли промышленности',
  description:
    'Подбор конвейерных лент, приводных ремней, цепей и мотор-барабанов для пищевой, логистической, деревообрабатывающей, автомобильной, полиграфической, табачной отраслей и аэропортов.',
};

export default function IndustriesPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Отрасли промышленности' }]} />

        <div className="max-w-3xl border-b border-slate-200 pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Отрасли промышленности
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Подбираем конвейерные и приводные решения с учётом санитарных допусков, температурных режимов, абразивных и ударных нагрузок каждой отрасли.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.slug}
              href={`/promyshlennost/${industry.slug}`}
              className="surface-card group flex h-full flex-col overflow-hidden transition-colors hover:border-slate-400"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={assetPath(industry.image)}
                  alt={industry.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-[#006FAE]">
                  {industry.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {industry.shortDescription}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-mono text-slate-500 tabular-nums">
                    {industry.categorySlugs.length} категорий
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#006FAE]">
                    Смотреть решения
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
