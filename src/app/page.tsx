import { assetPath } from '@/lib/assetPath';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Factory,
  MapPin,
  Phone,
} from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { getFeaturedProducts } from '@/data/products';
import { BRANCHES, SITE_INFO } from '@/data/branches';
import { NEWS_ITEMS, PARTNERS } from '@/data/company';
import { PRODUCTION_DATA, MOUNTING_DATA } from '@/data/services';
import { ProductCard } from '@/components/catalog/ProductCard';
import { QuoteButton } from '@/components/forms/QuoteButton';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { SupplyComparisonSection } from '@/components/home/SupplyComparisonSection';
import { IndustryShowcase } from '@/components/home/IndustryShowcase';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const marqueePartners = [...PARTNERS, ...PARTNERS];

  return (
    <>
      {/* 1. Компактный архитектурный сплит-Hero (всё помещается без прокрутки на 1366×768 и 1440×900) */}
      <section className="border-b border-[#E2EAF1] bg-gradient-to-b from-white to-[#F4F8FB]/70 py-5 sm:py-7 lg:py-8">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            {/* Левая колонка: заголовок, УТП, кнопки, 2×2 факты */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex w-fit rounded-full border border-[#CAE0EC] bg-[#EBF4F9] px-3 py-1 text-xs font-medium text-[#075683]">
                  Производство и поставки · с {SITE_INFO.foundedYear} года
                </span>

                <h1 className="mt-4 text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#0B1622] sm:text-4xl lg:text-[3.1rem]">
                  Конвейерные ленты и приводные системы
                </h1>

                <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Собственный цех в Москве с прессами 100–4000 мм, склад оригинальных комплектующих и круглосуточный монтаж по всей России.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/produktsiya"
                    className="inline-flex items-center gap-2 rounded-full bg-[#006FAE] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#075683]"
                  >
                    Смотреть каталог
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <QuoteButton
                    subject="Запрос расчёта с первого экрана"
                    className="inline-flex items-center gap-2 rounded-full border border-[#BFD0DF] bg-white px-6 py-3 text-sm font-semibold text-[#0B1622] transition-colors hover:border-[#006FAE] hover:text-[#006FAE]"
                  >
                    Запросить расчёт
                  </QuoteButton>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3.5 border-t border-[#D5E2EC] pt-5">
                <div>
                  <dd className="font-mono text-lg font-bold tracking-tight text-[#006FAE] tabular-nums">
                    100–4000 мм
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-600">ширина прессов в Москве</dt>
                </div>
                <div>
                  <dd className="font-mono text-lg font-bold tracking-tight text-[#0B1622] tabular-nums">
                    17 разделов
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-600">лент, ремней, цепей, роликов</dt>
                </div>
                <div>
                  <dd className="font-mono text-lg font-bold tracking-tight text-[#0B1622] tabular-nums">
                    11 филиалов
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-600">офисы и представители</dt>
                </div>
                <div>
                  <dd className="font-mono text-lg font-bold tracking-tight text-[#0B1622] tabular-nums">
                    24/7
                  </dd>
                  <dt className="mt-0.5 text-xs text-slate-600">выездной монтаж и Interroll</dt>
                </div>
              </dl>
            </div>

            {/* Правая колонка: чистое фото конвейера на всю высоту правой колонки */}
            <div className="lg:col-span-7">
              <div className="h-full overflow-hidden rounded-2xl border border-[#D5E2EC] bg-[#EEF4F8]">
                <img
                  src={assetPath('/images/hero-conveyor.jpg')}
                  alt="Промышленный ленточный конвейер из нержавеющей стали в производственном цехе"
                  className="aspect-[16/10] h-full w-full object-cover sm:aspect-[16/9] lg:aspect-auto lg:min-h-[420px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Бегущая лента технологических партнёров + ключевые цифры */}
      <section className="overflow-hidden border-b border-[#E2EAF1] bg-white py-6">
        <div className="marquee-wrapper relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28" />
          <div className="marquee-track items-center gap-10 px-6 sm:gap-14">
            {marqueePartners.map((partner, idx) => (
              <Link
                key={`${partner.name}-${idx}`}
                href="/partnery"
                className="whitespace-nowrap text-base font-bold tracking-tight text-slate-400 transition-colors hover:text-[#006FAE] sm:text-lg"
              >
                {partner.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Каталог в формате современной Bento-сетки */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0B1622] sm:text-4xl lg:text-[2.75rem]">
                Каталог продукции
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
                17 направлений конвейерных лент, приводных ремней, цепей, мотор-барабанов и оборудования.
              </p>
            </div>
            <Link
              href="/produktsiya"
              className="btn-pill shrink-0 border border-[#BFD0DF] bg-white px-5 py-2.5 text-sm text-[#0B1622] hover:border-[#006FAE] hover:bg-[#EBF4F9] hover:text-[#006FAE]"
            >
              Все 17 категорий
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Крупная тёмная bento-карточка: Конвейерные ленты */}
            <Link
              href={`/produktsiya/${CATEGORIES[1].slug}`}
              className="bento-card group relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-[#091C2C] p-7 text-white md:col-span-7 sm:min-h-[400px] sm:p-9"
            >
              <img
                src={assetPath('/images/cat-belts.jpg')}
                alt={CATEGORIES[1].title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061522]/95 via-[#061522]/55 to-transparent" />
              <div className="relative z-10 max-w-lg">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-medium text-[#BAE6FD] backdrop-blur-sm">
                  Раздел {CATEGORIES[1].number} · 15 подкатегорий
                </span>
                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {CATEGORIES[1].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E2EFF7]">
                  {CATEGORIES[1].shortDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#63C5FA]">
                  Перейти в раздел
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* Высокая светлая студийная bento-карточка: Модульные ленты */}
            <Link
              href={`/produktsiya/${CATEGORIES[2].slug}`}
              className="bento-card group flex min-h-[340px] flex-col justify-between overflow-hidden bg-white md:col-span-5 sm:min-h-[400px]"
            >
              <div className="p-7 pb-0 sm:p-9 sm:pb-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#006FAE] tabular-nums">
                    Раздел {CATEGORIES[2].number}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[#006FAE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#0B1622]">
                  {CATEGORIES[2].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {CATEGORIES[2].shortDescription}
                </p>
              </div>
              <div className="mt-6 flex h-52 items-center justify-center overflow-hidden p-5 sm:h-56">
                <img
                  src={assetPath(CATEGORIES[2].image)}
                  alt={CATEGORIES[2].title}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
            </Link>

            {/* Второй ряд bento: 3 выразительные плитки */}
            {[CATEGORIES[3], CATEGORIES[5], CATEGORIES[0]].map((cat) => (
              <Link
                key={cat.id}
                href={`/produktsiya/${cat.slug}`}
                className="bento-card group flex flex-col overflow-hidden bg-white md:col-span-4"
              >
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-[#EBF0F5] bg-white p-5">
                  <img
                    src={assetPath(cat.image)}
                    alt={cat.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#006FAE] tabular-nums">
                      Раздел {cat.number}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#006FAE]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0B1622] group-hover:text-[#006FAE]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {cat.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Компактный современный индекс остальных категорий */}
          <div className="mt-5 rounded-2xl border border-[#E2EAF1] bg-white p-5 sm:p-6">
            <p className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Ещё 12 разделов каталога
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter((c) => !['01', '02', '03', '04', '06'].includes(c.number)).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/produktsiya/${cat.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2EAF1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0B1622] transition-colors hover:border-[#006FAE] hover:bg-[#EBF4F9] hover:text-[#006FAE] sm:text-sm"
                >
                  <span className="font-mono text-[11px] text-[#1F8FCF] tabular-nums">{cat.number}</span>
                  <span>{cat.shortTitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Востребованные позиции (без выдуманных цен) */}
      <section className="border-y border-[#E2EAF1] bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0B1622] sm:text-4xl">
                Востребованные позиции
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
                Стоимость рассчитывается индивидуально под размеры и объём партии. Добавьте позиции в корзину запроса или отправьте заявку.
              </p>
            </div>
            <Link
              href="/search"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#006FAE] hover:text-[#075683]"
            >
              Поиск по артикулу
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Промышленный Kraftline 50/50 сплит + ультра-чистый редакционный Curri 50/50 CTA */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page space-y-12">
          {/* Kraftline 50/50 */}
          <div className="overflow-hidden border border-[#0B1622] bg-white shadow-[0_24px_60px_rgba(9,28,44,0.1)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#006FAE] p-8 text-white sm:p-12 lg:col-span-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#D8EFFA]">
                    {'<< С 1996 ГОДА << ПРЕССЫ 100–4000 ММ << МОСКВА <<'}
                  </p>
                  <h2 className="mt-6 text-3xl font-bold uppercase leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                    Собственное производство{' '}
                    <span className="mt-1 inline-block bg-[#0B1622] px-3 py-1 text-white">
                      в Москве
                    </span>
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#EBF6FC] sm:text-base">
                    {PRODUCTION_DATA.subtitle} Резка, горячая вулканизация ПВХ, ПУ, резины и силикона, приварка направляющих до 3000 мм, гофробортов, шлифовка и перфорация по эскизу.
                  </p>
                </div>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <QuoteButton
                    subject="Расчёт производства конвейерной ленты"
                    className="btn-chamfer bg-white px-7 py-4 text-sm uppercase tracking-wide text-[#0B1622] hover:bg-[#EBF4F9]"
                  >
                    Заказать расчёт
                  </QuoteButton>
                  <Link
                    href="/proizvodstvo"
                    className="btn-chamfer bg-[#0B1622] px-7 py-4 text-sm uppercase tracking-wide text-white hover:bg-[#1C2A39]"
                  >
                    О производстве
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[300px] border-t border-[#0B1622] bg-[#0B1622] lg:col-span-6 lg:border-l lg:border-t-0">
                <img
                  src={assetPath('/images/production-press.jpg')}
                  alt="Цех изготовления и вулканизации конвейерных лент ООО Русконбельт"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-5 right-5 max-w-[300px] border border-white/25 bg-[#0B1622]/90 p-4 text-white backdrop-blur-md">
                  <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#63C5FA]">
                    <span className="h-2 w-2 rounded-full bg-[#14AB0D]" aria-hidden="true" />
                    Параметры цеха
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold uppercase tabular-nums sm:text-sm">
                    Прессы 100–4000 мм · приварка до 3000 мм
                  </p>
                </div>
              </div>
            </div>
            <div className="border-t border-[#0B1622] bg-[#0B1622] px-6 py-3.5 text-center font-mono text-[11px] uppercase tracking-widest text-[#E2EFF7] sm:text-xs">
              Собственное производство и склад в Москве · 11 филиалов · Сервис 24/7 от Калининграда до Сахалина
            </div>
          </div>

          {/* Curri 50/50 — максимальный воздух, крупный 2-строчный заголовок, 1 кнопка, геометрия */}
          <div className="grid grid-cols-1 divide-y divide-[#CBDCE8] overflow-hidden border-y border-[#CBDCE8] bg-white md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden px-7 py-10 sm:p-14">
              <div className="relative z-10 max-w-sm">
                <h3 className="text-2xl font-medium leading-[1.12] tracking-[-0.03em] text-[#0B1622] sm:text-4xl">
                  Выездной монтаж
                  <br />
                  и сервис 24/7.
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  {MOUNTING_DATA.subtitle}
                </p>
              </div>
              <div className="relative z-10 mt-8">
                <Link
                  href="/montazh"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#006FAE] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#075683]"
                >
                  Вызвать инженера
                </Link>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 90"
                className="pointer-events-none absolute bottom-4 right-5 hidden h-20 w-48 text-[#C4D8E7] sm:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="14" y="24" width="192" height="42" rx="21" />
                <circle cx="35" cy="45" r="12" />
                <circle cx="185" cy="45" r="12" />
                <line x1="76" y1="45" x2="144" y2="45" />
                <polyline points="134,36 144,45 134,54" />
              </svg>
            </div>

            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden px-7 py-10 sm:p-14">
              <div className="relative z-10 max-w-sm">
                <h3 className="text-2xl font-medium leading-[1.12] tracking-[-0.03em] text-[#0B1622] sm:text-4xl">
                  Авторизованный
                  <br />
                  сервис Interroll.
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Гарантийный и постгарантийный ремонт мотор-барабанов DM80–217i с оригинальными запчастями.
                </p>
              </div>
              <div className="relative z-10 mt-8">
                <Link
                  href="/produktsiya/roliki-motor-barabany"
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#0B1622] bg-white px-6 py-3 text-sm font-semibold text-[#0B1622] transition-colors hover:bg-[#0B1622] hover:text-white"
                >
                  Подробнее о сервисе
                </Link>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 90"
                className="pointer-events-none absolute bottom-4 right-5 hidden h-20 w-48 text-[#C4D8E7] sm:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="12" y1="45" x2="50" y2="45" />
                <rect x="50" y="18" width="120" height="54" rx="5" />
                <line x1="170" y1="45" x2="208" y2="45" />
                <line x1="72" y1="18" x2="72" y2="72" />
                <line x1="148" y1="18" x2="148" y2="72" />
                <circle cx="110" cy="45" r="13" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Интерактивный шоукейс 7 отраслей */}
      <IndustryShowcase />

      {/* 7. Форматы поставок (Ramp) и таблица сравнения (AirShaper) */}
      <SupplyComparisonSection />

      {/* 8. Последние новости */}
      <section className="border-t border-[#E2EAF1] bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0B1622] sm:text-4xl">
              Новости компании
            </h2>
            <Link
              href="/novosti"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006FAE] hover:text-[#075683]"
            >
              Все новости
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NEWS_ITEMS.slice(0, 3).map((news) => (
              <Link
                key={news.slug}
                href={`/novosti/${news.slug}`}
                className="group flex flex-col rounded-2xl border border-[#E2EAF1] bg-[#F8FAFC] p-6 transition-all hover:border-[#006FAE]/50 hover:bg-white hover:shadow-[0_14px_32px_rgba(9,28,44,0.06)]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono">{news.displayDate}</span>
                  <span className="rounded-full bg-[#EBF4F9] px-2.5 py-0.5 font-semibold text-[#075683]">
                    {news.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-[#0B1622] group-hover:text-[#006FAE]">
                  {news.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{news.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-[#006FAE]">
                  Читать далее
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Контакты и форма заявки на главной */}
      <section className="border-t border-[#E2EAF1] bg-[#F4F8FB] py-16 sm:py-20 lg:py-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0B1622] sm:text-4xl">
              Контакты и заявка на расчёт
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Поможем подобрать конвейерную ленту, приводной ремень, цепь или мотор-барабан по артикулу, размерам или условиям работы оборудования.
            </p>

            <div className="mt-7 space-y-4 rounded-2xl border border-[#CAE0EC] bg-white p-6 text-sm shadow-[0_12px_32px_rgba(9,28,44,0.04)]">
              <div className="flex items-start gap-3">
                <Factory className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0B1622]">Головной офис и склад — Москва</p>
                  <p className="mt-0.5 text-slate-600">{SITE_INFO.legalAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div className="flex flex-col gap-0.5 font-mono font-semibold text-[#0B1622] tabular-nums">
                  <a href="tel:+74952342357" className="hover:text-[#006FAE]">{SITE_INFO.primaryPhone}</a>
                  <a href="tel:+74952348803" className="hover:text-[#006FAE]">{SITE_INFO.secondaryPhone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <p className="text-slate-700">
                  {SITE_INFO.officeHours} · {SITE_INFO.serviceHours}
                </p>
              </div>
              <div className="flex items-start gap-3 border-t border-[#E2EAF1] pt-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-600">
                    Представительства: {BRANCHES.slice(0, 6).map((b) => b.city).join(', ')} и ещё {BRANCHES.length - 6} городов.
                  </p>
                  <Link href="/kontakty" className="mt-1 inline-block text-xs font-semibold text-[#006FAE] hover:underline">
                    Переключить город и посмотреть все контакты →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2EAF1] bg-white p-6 shadow-[0_16px_44px_rgba(9,28,44,0.05)] sm:p-8 lg:col-span-7">
            <h3 className="mb-4 text-xl font-semibold tracking-tight text-[#0B1622]">Отправить запрос</h3>
            <InquiryForm subject="Заявка с главной страницы" />
          </div>
        </div>
      </section>
    </>
  );
}
