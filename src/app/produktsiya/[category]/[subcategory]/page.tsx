import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory, getProductsBySubcategory } from '@/data/products';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ProductCard } from '@/components/catalog/ProductCard';
import { QuoteButton } from '@/components/forms/QuoteButton';

export function generateStaticParams() {
  return CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => ({
      category: category.slug,
      subcategory: sub.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { category: catSlug, subcategory: subSlug } = await params;
  const category = getCategoryBySlug(catSlug);
  const sub = category?.subcategories.find((s) => s.slug === subSlug);
  if (!category || !sub) return {};
  return {
    title: `${sub.title} — ${category.shortTitle}`,
    description: sub.description,
  };
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category: catSlug, subcategory: subSlug } = await params;
  const category = getCategoryBySlug(catSlug);
  const sub = category?.subcategories.find((s) => s.slug === subSlug);
  if (!category || !sub) notFound();

  const exactProducts = getProductsBySubcategory(category.slug, sub.slug);
  const fallbackProducts = exactProducts.length > 0 ? exactProducts : getProductsByCategory(category.slug);

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'Каталог', href: '/produktsiya' },
            { label: category.shortTitle, href: `/produktsiya/${category.slug}` },
            { label: sub.title },
          ]}
        />

        <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <Link
            href={`/produktsiya/${category.slug}`}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#006FAE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Назад к разделу «{category.shortTitle}»
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {sub.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {sub.description}
          </p>
          <div className="mt-5">
            <QuoteButton
              subject={`Подбор: ${sub.title} (${category.shortTitle})`}
              className="btn-primary text-sm"
            >
              Запросить расчёт под размеры
            </QuoteButton>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            {exactProducts.length > 0 ? 'Позиции в подкатегории' : 'Позиции раздела'}
          </h2>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {fallbackProducts.length} поз.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fallbackProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
