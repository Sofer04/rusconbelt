import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CategoryCatalogClient } from '@/components/catalog/CategoryCatalogClient';
import { QuoteButton } from '@/components/forms/QuoteButton';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.title,
    description: category.shortDescription,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'Каталог', href: '/produktsiya' },
            { label: category.shortTitle },
          ]}
        />

        <div className="mb-8 grid grid-cols-1 gap-6 rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs font-semibold text-[#006FAE]">
              Раздел {category.number}
            </span>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {category.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {category.description}
            </p>
            {category.highlights.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-700 sm:text-sm">
                {category.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <QuoteButton
                subject={`Расчёт по категории: ${category.title}`}
                className="btn-primary text-sm"
              >
                Запросить расчёт
              </QuoteButton>
              <Link href="/proizvodstvo" className="btn-outline text-sm">
                Изготовление под размер
              </Link>
            </div>
          </div>

          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E2EAF1] bg-white p-5 lg:col-span-4">
            <img
              src={assetPath(category.image)}
              alt={category.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        {/* Подкатегории */}
        {category.subcategories.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-3 text-base font-bold text-slate-900">Подкатегории</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/produktsiya/${category.slug}/${sub.slug}`}
                  className="rounded-md border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-[#006FAE]"
                >
                  <p className="text-sm font-semibold text-slate-900">{sub.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">{sub.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Позиции с фильтрами и таблицей сравнения */}
        <CategoryCatalogClient
          products={products}
          filterableFields={category.filterableFields}
        />
      </div>
    </div>
  );
}
