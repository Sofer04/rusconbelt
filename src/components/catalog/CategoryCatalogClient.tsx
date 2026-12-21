'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { LayoutGrid, ListFilter, RotateCcw, Table2 } from 'lucide-react';
import type { CategoryFilterDef } from '@/data/categories';
import type { Product } from '@/data/products';
import { ProductCard } from './ProductCard';
import { AddToCartButton } from './AddToCartButton';
import { QuoteButton } from '@/components/forms/QuoteButton';

interface CategoryCatalogClientProps {
  products: Product[];
  filterableFields: CategoryFilterDef[];
}

export function CategoryCatalogClient({ products, filterableFields }: CategoryCatalogClientProps) {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({});
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const availableOptions = useMemo(() => {
    return filterableFields
      .map((field) => {
        const present = field.options.filter((opt) =>
          products.some((p) => p.filterAttrs[field.key] === opt)
        );
        return { ...field, options: present };
      })
      .filter((f) => f.options.length > 0);
  }, [filterableFields, products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      Object.entries(selectedFilters).every(([key, value]) => {
        if (!value) return true;
        return p.filterAttrs[key] === value;
      })
    );
  }, [products, selectedFilters]);

  const hasActiveFilters = Object.values(selectedFilters).some(Boolean);

  function toggleFilter(key: string, value: string) {
    setSelectedFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? '' : value,
    }));
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <ListFilter className="h-4 w-4 text-[#006FAE]" aria-hidden="true" />
            <span>
              Позиций: <span className="font-mono tabular-nums">{filteredProducts.length}</span>
              {hasActiveFilters && (
                <span className="font-normal text-slate-500"> из {products.length}</span>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => setSelectedFilters({})}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Сбросить
              </button>
            )}
            <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5" role="group" aria-label="Вид отображения">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Карточки</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'table' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Таблица</span>
              </button>
            </div>
          </div>
        </div>

        {availableOptions.length > 0 && (
          <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {availableOptions.map((field) => (
              <div key={field.key}>
                <p className="mb-2 text-xs font-semibold text-slate-600">{field.label}</p>
                <div className="flex flex-wrap gap-1.5">
                  {field.options.map((opt) => {
                    const active = selectedFilters[field.key] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleFilter(field.key, opt)}
                        aria-pressed={active}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#006FAE] bg-[#006FAE] text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            По выбранным фильтрам позиции не найдены
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Сбросьте фильтры или отправьте нам параметры оборудования для индивидуального подбора.
          </p>
          <button
            type="button"
            onClick={() => setSelectedFilters({})}
            className="btn-outline mt-4 text-sm"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3">Артикул / модель</th>
                  <th className="px-4 py-3">Наименование</th>
                  <th className="px-4 py-3">Бренд</th>
                  <th className="px-4 py-3">Ключевые параметры</th>
                  <th className="px-4 py-3 text-right">Запрос</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                      {product.sku}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/tovar/${product.slug}`}
                        className="font-semibold text-slate-900 hover:text-[#006FAE]"
                      >
                        {product.title}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600">
                      {product.brand}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      {product.keySpecs.map((s) => `${s.label}: ${s.value}`).join(' · ')}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <AddToCartButton
                          product={product}
                          label="В корзину"
                          className="btn-outline px-2.5 py-1.5 text-xs"
                        />
                        <QuoteButton
                          productTitle={product.title}
                          className="btn-primary px-2.5 py-1.5 text-xs"
                        >
                          Цена
                        </QuoteButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
