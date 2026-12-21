'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, Info, Minus } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';

interface TierCard {
  id: 'stock' | 'production' | 'service';
  name: string;
  description: string;
  priceLabel: string;
  priceSub: string;
  highlight?: boolean;
  ctaLabel: string;
  ctaHref?: string;
  ctaSubject?: string;
  features: string[];
}

const TIER_CARDS: TierCard[] = [
  {
    id: 'stock',
    name: 'Поставка со склада',
    description: 'Серийные позиции для плановой замены и поддержания резерва на предприятии.',
    priceLabel: 'По запросу',
    priceSub: 'Расчёт по артикулу и объёму партии',
    ctaLabel: 'Смотреть каталог',
    ctaHref: '/produktsiya',
    features: [
      'Приводные ремни Continental (HTD, клиновые)',
      'Роликовые цепи BS и ANSI (SEDIS, Tsubaki)',
      'Замки и соединители Flexco, Alligator',
      'Мотор-барабаны и ролики Interroll',
    ],
  },
  {
    id: 'production',
    name: 'Изготовление в размер',
    description: 'Выпуск готовых конвейерных лент и специальных ремней в собственном цехе в Москве.',
    priceLabel: 'Индивидуальный расчёт',
    priceSub: 'По ширине, длине и чертежу заказчика',
    highlight: true,
    ctaLabel: 'Получить расчёт',
    ctaSubject: 'Расчёт изготовления ленты в размер',
    features: [
      'Горячая вулканизация на прессах 100–4000 мм',
      'Одновременная приварка направляющих до 3000 мм',
      'Приварка гофробортов, перегородок и покрытий',
      'Обязательная гарантия качества на работы',
    ],
  },
  {
    id: 'service',
    name: 'Выездной сервис 24/7',
    description: 'Оперативная стыковка лент, пусконаладка и ремонт оборудования на площадке заказчика.',
    priceLabel: 'По заявке',
    priceSub: 'Круглосуточный выезд по всей России',
    ctaLabel: 'Вызвать сервис',
    ctaSubject: 'Заявка на выездной монтаж / сервис 24/7',
    features: [
      'Выезд бригады от Калининграда до Сахалина',
      'Стыковка сваркой или механическими замками',
      'Авторизованный ремонт мотор-барабанов Interroll',
      'Технический аудит и рекомендации инженеров',
    ],
  },
];

interface ComparisonGroup {
  group: string;
  rows: {
    label: string;
    hint?: string;
    stock: boolean | string;
    production: boolean | string;
    service: boolean | string;
  }[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    group: 'Поставка и подбор',
    rows: [
      { label: 'Подбор по артикулу или аналогу', stock: true, production: true, service: true },
      {
        label: 'Технические даташиты и каталоги (PDF)',
        hint: 'Для линеек uni (Unichains), Alligator и др. доступны официальные технические листы.',
        stock: true,
        production: true,
        service: 'По запросу',
      },
      {
        label: 'Готовые позиции со склада в Москве',
        stock: true,
        production: 'Базовое полотно',
        service: 'Ремкомплекты',
      },
    ],
  },
  {
    group: 'Производство и обработка',
    rows: [
      { label: 'Раскрой и резка в размер заказчика', stock: 'Стандарт', production: true, service: 'На объекте' },
      {
        label: 'Горячая вулканизация на прессах',
        hint: 'Прессы последнего поколения шириной от 100 до 4000 мм без водяного охлаждения.',
        stock: false,
        production: '100–4000 мм',
        service: 'Мобильный пресс',
      },
      { label: 'Приварка направляющих и гофробортов', stock: false, production: 'до 3000 мм', service: false },
      { label: 'Шлифовка и перфорация по эскизу', stock: false, production: true, service: false },
    ],
  },
  {
    group: 'Монтаж, гарантия и поддержка',
    rows: [
      { label: 'Круглосуточный выездной сервис 24/7', stock: false, production: 'По согласованию', service: true },
      {
        label: 'Авторизованный сервис Interroll',
        hint: 'Гарантийный и постгарантийный ремонт барабанных двигателей с оригинальными запчастями.',
        stock: 'Запчасти',
        production: false,
        service: true,
      },
      { label: 'Обязательная гарантия на работы', stock: 'На изделие', production: true, service: true },
    ],
  },
];

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#006FAE]/12 text-[#006FAE]">
        <Check className="h-4 w-4 stroke-[2.5]" aria-label="Включено" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-slate-300" aria-label="Не входит">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return <span className="font-mono text-xs font-medium text-[#0B1622]">{value}</span>;
}

export function SupplyComparisonSection() {
  const { openQuoteModal } = useQuoteModal();
  const [quickContact, setQuickContact] = useState('');
  const [tableOpen, setTableOpen] = useState(true);

  function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    const contact = quickContact.trim();
    openQuoteModal({
      subject: 'Расчёт изготовления ленты в размер',
      message: contact
        ? `Контакт для ответа: ${contact}\nПрошу рассчитать изготовление конвейерной ленты по нашим размерам.`
        : 'Прошу рассчитать изготовление конвейерной ленты по нашим размерам.',
    });
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#0B1622] sm:text-4xl lg:text-[2.75rem]">
            Форматы поставок и расчёта
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Мы не публикуем ориентировочные прайс-листы: стоимость зависит от габаритов полотна, типа корда, покрытия, стыковки и объёма партии.
          </p>
        </div>

        {/* 3-колоночные карточки в современном стиле Ramp */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {TIER_CARDS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-7 transition-shadow sm:p-8 ${
                tier.highlight
                  ? 'border-[#006FAE] bg-[#EBF4F9] shadow-[0_20px_50px_rgba(0,111,174,0.12)]'
                  : 'border-[#E2EAF1] bg-white hover:shadow-[0_12px_32px_rgba(9,28,44,0.06)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-tight text-[#0B1622]">{tier.name}</h3>
                  {tier.highlight && (
                    <span className="rounded-full bg-[#006FAE] px-3 py-1 text-[11px] font-semibold text-white">
                      Собственный цех
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{tier.description}</p>
                <div className="mt-6 border-y border-[#D5E2EC] py-4">
                  <p className="text-2xl font-semibold tracking-tight text-[#0B1622]">{tier.priceLabel}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{tier.priceSub}</p>
                </div>

                {tier.highlight ? (
                  <form onSubmit={handleQuickSubmit} className="mt-6">
                    <label htmlFor="quick-production-contact" className="mb-2 block text-xs font-semibold text-[#075683]">
                      Быстрый запрос расчёта
                    </label>
                    <div className="flex flex-col gap-2 rounded-xl border border-[#BFD0DF] bg-white p-1.5 sm:flex-row">
                      <input
                        id="quick-production-contact"
                        type="text"
                        value={quickContact}
                        onChange={(e) => setQuickContact(e.target.value)}
                        placeholder="Email или телефон"
                        className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[#0B1622] placeholder:text-slate-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#006FAE] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#075683]"
                      >
                        {tier.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-6">
                    {tier.ctaHref ? (
                      <Link href={tier.ctaHref} className="btn-pill w-full border border-[#BFD0DF] bg-white py-3 text-sm text-[#0B1622] hover:border-[#006FAE] hover:bg-[#EBF4F9]">
                        {tier.ctaLabel}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openQuoteModal({ subject: tier.ctaSubject })}
                        className="btn-pill w-full bg-[#0B1622] py-3 text-sm text-white hover:bg-[#006FAE]"
                      >
                        {tier.ctaLabel}
                      </button>
                    )}
                  </div>
                )}

                <ul className="mt-7 space-y-3 text-sm text-slate-700">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#006FAE]/12 text-[#006FAE]">
                        <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Переключатель-аккордеон к таблице сравнения (Ramp + AirShaper) */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setTableOpen((prev) => !prev)}
            aria-expanded={tableOpen}
            aria-controls="supply-comparison-table"
            className="inline-flex items-center gap-2 rounded-full border border-[#BFD0DF] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1622] transition-colors hover:border-[#006FAE] hover:bg-[#EBF4F9] hover:text-[#075683]"
          >
            {tableOpen ? 'Скрыть сравнение возможностей' : 'Сравнить параметры поставок и сервиса'}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${tableOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Сгруппированная таблица сравнения (AirShaper) */}
        {tableOpen && (
          <div
            id="supply-comparison-table"
            className="mt-6 overflow-hidden rounded-2xl border border-[#E2EAF1] bg-white shadow-[0_12px_36px_rgba(9,28,44,0.05)]"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2EAF1]">
                    <th className="w-[34%] bg-white px-6 py-5 align-bottom">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Параметр
                      </span>
                    </th>
                    <th className="w-[22%] bg-white px-4 py-5 text-center align-bottom">
                      <p className="text-sm font-bold text-[#0B1622]">Со склада</p>
                      <Link
                        href="/produktsiya"
                        className="mt-2.5 inline-flex w-full justify-center rounded-full border border-[#BFD0DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1622] hover:border-[#006FAE] hover:text-[#006FAE]"
                      >
                        Каталог
                      </Link>
                    </th>
                    <th className="w-[22%] bg-[#EBF4F9] px-4 py-5 text-center align-bottom">
                      <p className="text-sm font-bold text-[#075683]">Производство</p>
                      <button
                        type="button"
                        onClick={() => openQuoteModal({ subject: 'Расчёт изготовления ленты в размер' })}
                        className="mt-2.5 inline-flex w-full justify-center rounded-full bg-[#006FAE] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#075683]"
                      >
                        Запросить расчёт
                      </button>
                    </th>
                    <th className="w-[22%] bg-white px-4 py-5 text-center align-bottom">
                      <p className="text-sm font-bold text-[#0B1622]">Сервис 24/7</p>
                      <button
                        type="button"
                        onClick={() => openQuoteModal({ subject: 'Заявка на выездной монтаж / сервис 24/7' })}
                        className="mt-2.5 inline-flex w-full justify-center rounded-full bg-[#0B1622] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#006FAE]"
                      >
                        Вызвать бригаду
                      </button>
                    </th>
                  </tr>
                </thead>
                {COMPARISON_GROUPS.map((group) => (
                  <tbody key={group.group}>
                    <tr className="border-y border-[#CAE0EC] bg-[#F4F8FB]">
                      <th
                        colSpan={4}
                        className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#075683]"
                      >
                        {group.group}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-[#EBF0F5] last:border-b-0">
                        <td className="px-6 py-3.5 text-sm text-slate-800">
                          <span className="inline-flex items-center gap-1.5">
                            <span>{row.label}</span>
                            {row.hint && (
                              <span
                                title={row.hint}
                                aria-label={row.hint}
                                className="shrink-0 text-[#1F8FCF]"
                              >
                                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <CellValue value={row.stock} />
                        </td>
                        <td className="bg-[#EBF4F9]/75 px-4 py-3.5 text-center">
                          <CellValue value={row.production} />
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <CellValue value={row.service} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
