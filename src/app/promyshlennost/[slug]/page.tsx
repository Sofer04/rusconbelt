import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRIES, getIndustryBySlug } from '@/data/industries';
import { getCategoryBySlug } from '@/data/categories';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { InquiryForm } from '@/components/forms/InquiryForm';

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return {
    title: industry.title,
    description: industry.shortDescription,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const categories = industry.categorySlugs
    .map((s) => getCategoryBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'Отрасли', href: '/promyshlennost' },
            { label: industry.shortTitle },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-lg border border-slate-200 bg-white lg:grid-cols-12">
          <div className="p-6 sm:p-9 lg:col-span-7">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {industry.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {industry.description}
            </p>
            <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
              Ключевые требования отрасли
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              {industry.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-h-[260px] bg-slate-100 lg:col-span-5">
            <img
              src={assetPath(industry.image)}
              alt={industry.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Применимые категории каталога */}
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Применимые категории каталога
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Перейдите в нужный раздел для подбора позиций и просмотра технических характеристик.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/produktsiya/${cat.slug}`}
                className="surface-card group flex flex-col justify-between p-5 transition-colors hover:border-[#006FAE]"
              >
                <div>
                  <span className="font-mono text-xs text-[#006FAE] tabular-nums">
                    Раздел {cat.number}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-[#006FAE]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{cat.shortDescription}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#006FAE]">
                  Открыть в каталоге
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Матрица подбора для хлебопекарной отрасли (подтверждённые данные) */}
        {industry.matrix && industry.matrix.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              {industry.matrixTitle || 'Примеры подбора материалов'}
            </h2>
            <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Применение</th>
                      <th className="px-4 py-3">Рекомендуемый материал</th>
                      <th className="px-4 py-3">Оборудование</th>
                      <th className="px-4 py-3">Примечание</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {industry.matrix.map((row) => (
                      <tr key={row.material} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900">{row.application}</td>
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-[#075683]">
                          {row.material}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{row.equipment}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <section className="mt-12 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Запросить подбор для отрасли «{industry.shortTitle}»
          </h2>
          <p className="mt-1 mb-5 text-sm text-slate-600">
            Опишите участок линии, продукт, рабочую температуру или модель оборудования.
          </p>
          <InquiryForm subject={`Подбор для отрасли: ${industry.title}`} />
        </section>
      </div>
    </div>
  );
}
