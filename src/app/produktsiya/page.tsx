import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORIES, CATEGORY_GROUPS } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { QuoteButton } from '@/components/forms/QuoteButton';

export const metadata: Metadata = {
  title: 'Каталог продукции — 17 категорий конвейерных и приводных комплектующих',
  description:
    'Конвейерные и модульные ленты, приводные ремни, мотор-барабаны Interroll, роликовые цепи, замки, направляющие и оборудование.',
};

export default function CatalogPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Каталог продукции' }]} />

        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Каталог продукции
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              17 категорий комплектующих для конвейерных и приводных систем. Стоимость всех позиций рассчитывается индивидуально по размерам и объёму партии.
            </p>
          </div>
          <form action="/search" method="get" className="flex w-full gap-2 lg:max-w-md">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                name="q"
                placeholder="Артикул или название: HTD, DM80, ПВХ..."
                aria-label="Поиск по каталогу"
                className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#006FAE] focus:outline-none"
              />
            </div>
            <button type="submit" className="btn-secondary shrink-0 px-4 py-2.5 text-sm">
              Найти
            </button>
          </form>
        </div>

        <div className="mt-10 space-y-12">
          {CATEGORY_GROUPS.map((group) => {
            const groupCategories = CATEGORIES.filter((c) => c.group === group.id);
            return (
              <section key={group.id}>
                <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  {group.label}
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {groupCategories.map((cat) => {
                    const count = getProductsByCategory(cat.slug).length;
                    return (
                      <article
                        key={cat.id}
                        className="surface-card group flex h-full flex-col overflow-hidden transition-colors hover:border-slate-400"
                      >
                        <Link
                          href={`/produktsiya/${cat.slug}`}
                          className="flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-[#EBF0F5] bg-white p-5"
                        >
                          <img
                            src={assetPath(cat.image)}
                            alt={cat.title}
                            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500 tabular-nums">
                            <span className="text-[#006FAE]">Раздел {cat.number}</span>
                            <span>
                              {count} {count === 1 ? 'позиция' : 'поз.'}
                            </span>
                          </div>
                          <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">
                            <Link
                              href={`/produktsiya/${cat.slug}`}
                              className="transition-colors hover:text-[#006FAE]"
                            >
                              {cat.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {cat.shortDescription}
                          </p>
                          {cat.subcategories.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {cat.subcategories.slice(0, 3).map((sub) => (
                                <Link
                                  key={sub.slug}
                                  href={`/produktsiya/${cat.slug}/${sub.slug}`}
                                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-slate-400 hover:text-[#006FAE]"
                                >
                                  {sub.title}
                                </Link>
                              ))}
                              {cat.subcategories.length > 3 && (
                                <span className="px-1.5 py-1 text-[11px] text-slate-500">
                                  +{cat.subcategories.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                          <Link
                            href={`/produktsiya/${cat.slug}`}
                            className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#006FAE]"
                          >
                            Перейти в раздел
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 rounded-lg bg-[#1C1C1C] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold sm:text-2xl">Не нашли нужный артикул или аналог?</h2>
            <p className="mt-2 text-sm text-slate-300">
              Отправьте маркировку, фотографию или размеры — инженеры подберут замену и рассчитают стоимость.
            </p>
          </div>
          <QuoteButton
            subject="Подбор аналога по каталогу"
            className="btn-primary shrink-0 px-6 py-3 text-sm"
          >
            Запросить подбор
          </QuoteButton>
        </div>
      </div>
    </div>
  );
}
