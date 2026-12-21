import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, FileText, Info, Phone } from 'lucide-react';
import { PRODUCTS, getProductBySlug, getProductsByCategory } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import { getIndustryBySlug } from '@/data/industries';
import { SITE_INFO } from '@/data/branches';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { AddToCartButton } from '@/components/catalog/AddToCartButton';
import { QuoteButton } from '@/components/forms/QuoteButton';
import { ProductCard } from '@/components/catalog/ProductCard';
import { InquiryForm } from '@/components/forms/InquiryForm';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.title} (${product.sku})`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const relatedProducts = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const industries = product.relatedIndustries
    .map((s) => getIndustryBySlug(s))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'Каталог', href: '/produktsiya' },
            ...(category
              ? [{ label: category.shortTitle, href: `/produktsiya/${category.slug}` }]
              : []),
            { label: product.title },
          ]}
        />

        {/* Верхняя карточка товара */}
        <div className="grid grid-cols-1 gap-8 rounded-lg border border-slate-200 bg-white p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E2EAF1] bg-white p-6">
              <img
                src={assetPath(product.image)}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {product.documents && product.documents.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Техническая документация
                </p>
                {product.documents.map((doc) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:border-[#006FAE] hover:text-[#006FAE]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <FileText className="h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
                      <span className="truncate">{doc.title}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-500">
                      {doc.format}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded bg-[#1C1C1C] px-2.5 py-1 font-mono font-semibold text-white">
                {product.sku}
              </span>
              <span className="rounded bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                {product.brand}
              </span>
              <span className="rounded bg-[#EBF4F9] px-2.5 py-1 font-semibold text-[#075683]">
                Индивидуальный расчёт
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {product.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.description}
            </p>

            {/* Ключевые характеристики */}
            {product.keySpecs.length > 0 && (
              <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-slate-200 py-4 sm:grid-cols-3">
                {product.keySpecs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-slate-500">{spec.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Блок цены по запросу и действий */}
            <div className="mt-6 rounded-md border border-slate-200 bg-[#F4F8FB] p-4 sm:p-5">
              <p className="text-base font-bold text-slate-900">Стоимость по запросу</p>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">{product.priceNote}</p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <QuoteButton
                  productTitle={product.title}
                  className="btn-primary flex-1 justify-center py-3 text-sm"
                >
                  Запросить цену
                </QuoteButton>
                <AddToCartButton
                  product={product}
                  label="Добавить в корзину запроса"
                  className="btn-secondary flex-1 justify-center py-3 text-sm"
                />
              </div>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#006FAE]" aria-hidden="true" />
                  <a href="tel:+74952342357" className="font-mono font-semibold text-slate-900 hover:text-[#006FAE]">
                    {SITE_INFO.primaryPhone}
                  </a>
                </span>
                <a href={`mailto:${SITE_INFO.primaryEmail}`} className="font-medium hover:text-[#006FAE]">
                  {SITE_INFO.primaryEmail}
                </a>
              </p>
            </div>

            {/* Применение */}
            {product.applications.length > 0 && (
              <div className="mt-5">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Области применения
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Сгруппированные таблицы технических характеристик (адаптация AirShaper / Ramp) */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Технические характеристики
            </h2>
            {product.specs.map((group) => (
              <div key={group.group} className="overflow-hidden rounded-lg border border-[#CAE0EC] bg-white">
                <div className="border-b border-[#CAE0EC] bg-[#EBF4F9] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#075683] sm:px-5">
                  {group.group}
                </div>
                <dl className="divide-y divide-[#E6EEF4]">
                  {group.items.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1 px-4 py-3 text-sm even:bg-[#F8FBFD] sm:grid-cols-12 sm:gap-4 sm:px-5"
                    >
                      <dt className="flex items-start gap-1.5 text-slate-700 sm:col-span-5">
                        <span>{item.label}</span>
                        {item.hint && (
                          <span title={item.hint} aria-label={item.hint} className="mt-0.5 shrink-0 text-[#1F8FCF]">
                            <Info className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        )}
                      </dt>
                      <dd className="font-mono text-[13px] font-medium text-[#141920] sm:col-span-7 sm:text-right">
                        {item.value}
                        {item.hint && (
                          <span className="mt-1 block font-sans text-xs font-normal text-slate-500 sm:hidden">
                            {item.hint}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}

            {industries.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-bold text-slate-900">Применимые отрасли</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/promyshlennost/${ind.slug}`}
                      className="rounded-md border border-slate-200 bg-[#F4F8FB] px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-[#006FAE] hover:text-[#006FAE]"
                    >
                      {ind.title} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Форма быстрого запроса прямо на карточке */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">Запросить расчёт</h2>
              <p className="mt-1 mb-4 text-xs text-slate-600">
                Укажите требуемую ширину, длину, количество или условия работы — мы подготовим коммерческое предложение.
              </p>
              <InquiryForm
                subject={`Запрос цены: ${product.title} (${product.sku})`}
                initialMessage={`Интересует позиция: ${product.title} (${product.sku}).`}
                compact
              />
            </div>
          </div>
        </section>

        {/* Похожие позиции */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="mb-6 text-xl font-bold text-slate-900 sm:text-2xl">
              Другие позиции категории
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
