'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRIES } from '@/data/industries';
import { getCategoryBySlug } from '@/data/categories';
import { assetPath } from '@/lib/assetPath';

export function IndustryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = INDUSTRIES[activeIndex] ?? INDUSTRIES[0];
  const recommendedCategories = active.categorySlugs
    .map((slug) => getCategoryBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section className="border-y border-[#E2EAF1] bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0B1622] sm:text-4xl">
              Решения по отраслям
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              Выберите вашу отрасль — покажем ключевые требования и применимые категории каталога.
            </p>
          </div>
          <Link
            href="/promyshlennost"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#006FAE] hover:text-[#075683]"
          >
            Все 7 отраслей
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Нумерованный интерактивный список отраслей */}
          <div
            className="flex flex-col divide-y divide-[#E2EAF1] border-y border-[#E2EAF1] lg:col-span-5"
            role="tablist"
            aria-label="Отрасли промышленности"
          >
            {INDUSTRIES.map((industry, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={industry.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group flex items-center justify-between gap-3 px-4 py-4 text-left transition-colors sm:px-5 ${
                    isActive
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'bg-white text-[#0B1622] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive ? 'text-[#006FAE]' : 'text-slate-400 group-hover:text-[#1F8FCF]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate text-sm font-semibold sm:text-base">
                      {industry.shortTitle}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-slate-500">
                    <span className="hidden font-mono sm:inline tabular-nums">
                      {industry.categorySlugs.length} разд.
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isActive ? 'translate-x-0.5 text-[#006FAE]' : 'text-slate-300 group-hover:text-[#006FAE]'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Крупная редакционная карточка выбранной отрасли */}
          <div
            role="tabpanel"
            className="flex flex-col overflow-hidden rounded-[24px] border border-[#E2EAF1] bg-[#F8FAFC] shadow-[0_16px_48px_rgba(9,28,44,0.06)] lg:col-span-7"
          >
            <div className="relative h-56 overflow-hidden bg-[#091C2C] sm:h-64">
              <img
                src={assetPath(active.image)}
                alt={active.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091C2C]/85 via-[#091C2C]/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {active.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {active.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-[#0B1622] sm:grid-cols-2">
                  {active.requirements.slice(0, 4).map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#006FAE]/12 text-[#006FAE]">
                        <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span className="text-xs leading-relaxed sm:text-sm">{req}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <p className="mb-2.5 text-xs font-semibold text-slate-500">
                    Применимые категории каталога:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recommendedCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/produktsiya/${cat.slug}`}
                        className="rounded-full border border-[#CAE0EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#075683] transition-colors hover:border-[#006FAE] hover:bg-[#006FAE] hover:text-white"
                      >
                        {cat.shortTitle}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E2EAF1] pt-5">
                <Link
                  href={`/promyshlennost/${active.slug}`}
                  className="btn-pill bg-[#006FAE] px-6 py-3 text-sm text-white hover:bg-[#075683]"
                >
                  Открыть отраслевые решения
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {active.matrix && (
                  <span className="text-xs font-medium text-[#075683]">
                    Внутри — таблица подбора для хлебопечения
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
