'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchCatalog, type SearchResultType } from '@/data/search';
import { QuoteButton } from '@/components/forms/QuoteButton';

const QUICK_QUERIES = ['HTD', 'DM80', 'uni ACB', 'ПВХ', 'REOclean', 'Alligator', 'RS05B-1'];

const TYPE_TABS: { id: 'all' | SearchResultType; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'product', label: 'Товары' },
  { id: 'category', label: 'Категории' },
  { id: 'industry', label: 'Отрасли' },
  { id: 'article', label: 'Статьи' },
  { id: 'news', label: 'Новости' },
];

export function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(currentQuery);
  const [activeType, setActiveType] = useState<'all' | SearchResultType>('all');

  const allResults = useMemo(() => searchCatalog(currentQuery), [currentQuery]);

  const countsByType = useMemo(() => {
    const map: Record<string, number> = { all: allResults.length };
    for (const r of allResults) {
      map[r.type] = (map[r.type] ?? 0) + 1;
    }
    return map;
  }, [allResults]);

  const visibleResults = useMemo(() => {
    if (activeType === 'all') return allResults;
    return allResults.filter((r) => r.type === activeType);
  }, [allResults, activeType]);

  function submitQuery(q: string) {
    const trimmed = q.trim();
    setInputValue(trimmed);
    setActiveType('all');
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitQuery(inputValue);
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            maxLength={120}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Введите артикул, серию, материал или название товара..."
            aria-label="Поисковый запрос"
            className="w-full rounded-md border border-slate-300 bg-white py-3 pl-11 pr-10 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#006FAE] focus:outline-none"
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => submitQuery('')}
              aria-label="Очистить запрос"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button type="submit" className="btn-primary px-6 py-3 text-sm sm:text-base">
          Найти
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-medium text-slate-500">Частые запросы:</span>
        {QUICK_QUERIES.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => submitQuery(q)}
            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-slate-700 transition-colors hover:border-[#006FAE] hover:text-[#006FAE]"
          >
            {q}
          </button>
        ))}
      </div>

      {!currentQuery ? (
        <div className="mt-10 rounded-lg border border-slate-200 bg-white p-8 text-center">
          <p className="text-lg font-bold text-slate-900">Начните поиск по каталогу и разделам сайта</p>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
            Поддерживается поиск по артикулам (<span className="font-mono">HTD 288 8M</span>,{' '}
            <span className="font-mono">DM80</span>, <span className="font-mono">uni ACB</span>,{' '}
            <span className="font-mono">RS05B-1</span>), брендам, материалам, отраслям и техническим статьям.
          </p>
        </div>
      ) : allResults.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center sm:p-10">
          <h2 className="text-xl font-bold text-slate-900">
            По запросу «{currentQuery}» ничего не найдено
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Проверьте написание артикула или попробуйте более короткое название (например, HTD, DM80, ПВХ, цепи). Также мы можем подобрать аналог по вашему описанию.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/produktsiya" className="btn-outline text-sm">
              Перейти в каталог
            </Link>
            <QuoteButton
              subject={`Не нашли по поиску: ${currentQuery}`}
              message={`Искали позицию «${currentQuery}», но она не нашлась в поиске. Прошу помочь с подбором.`}
              className="btn-primary text-sm"
            >
              Запросить подбор у инженера
            </QuoteButton>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-700">
              По запросу <strong className="text-slate-900">«{currentQuery}»</strong> найдено:{' '}
              <strong className="font-mono text-slate-900 tabular-nums">{allResults.length}</strong>
            </p>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Фильтр по типу результатов">
              {TYPE_TABS.filter((tab) => tab.id === 'all' || (countsByType[tab.id] ?? 0) > 0).map(
                (tab) => {
                  const active = activeType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveType(tab.id)}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#1C1C1C] bg-[#1C1C1C] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {tab.label}{' '}
                      <span className="ml-1 font-mono opacity-80 tabular-nums">
                        {countsByType[tab.id] ?? 0}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <ul className="space-y-3">
            {visibleResults.map((result) => (
              <li key={result.id}>
                <Link
                  href={result.href}
                  className="surface-card group flex flex-col justify-between gap-2 p-4 transition-colors hover:border-[#006FAE] sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-[#EBF4F9] px-2 py-0.5 font-semibold text-[#075683]">
                        {result.typeLabel}
                      </span>
                      {result.meta && (
                        <span className="font-mono text-slate-500">{result.meta}</span>
                      )}
                    </div>
                    <h2 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-[#006FAE]">
                      {result.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">{result.subtitle}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#006FAE]">
                    Открыть
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
