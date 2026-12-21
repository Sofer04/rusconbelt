'use client';

import { assetPath } from '@/lib/assetPath';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Wrench,
  X,
} from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { SITE_INFO } from '@/data/branches';
import { useBranch } from '@/context/BranchContext';
import { useCart } from '@/context/CartContext';
import { useQuoteModal } from '@/context/QuoteModalContext';
import { RusconbeltLogo } from '@/components/brand/RusconbeltLogo';

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { branch, branches, setBranchId } = useBranch();
  const { totalCount, hydrated } = useCart();
  const { openQuoteModal } = useQuoteModal();

  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategorySlug, setActiveCategorySlug] = useState(CATEGORIES[1].slug);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatalogOpen, setMobileCatalogOpen] = useState(false);
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeCategory =
    CATEGORIES.find((c) => c.slug === activeCategorySlug) ?? CATEGORIES[0];

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setBranchMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
        setBranchMenuOpen(false);
        setSearchOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
        setBranchMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchValue.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }

  const primaryPhone = branch.phones[0] ?? SITE_INFO.primaryPhone;
  const telHref = `tel:${primaryPhone.replace(/[^\d+]/g, '')}`;

  return (
    <>
      {/* Плавающая современная шапка (референс Baukit + Chesapeake Plywood) */}
      <header ref={headerRef} className="sticky top-0 z-40 pb-1 pt-2.5 sm:pt-3">
        <div className="container-page">
          <div className="floating-nav flex h-16 items-center justify-between gap-3 rounded-2xl px-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-4 lg:gap-6">
              <Link
                href="/"
                className="flex shrink-0 items-center"
                aria-label="ООО «Русконбельт» — на главную"
              >
                <RusconbeltLogo variant="light" className="h-7 sm:h-8" />
              </Link>

              <nav aria-label="Основная навигация" className="hidden items-center gap-0.5 lg:flex">
                <button
                  type="button"
                  onClick={() => {
                    setMegaOpen((prev) => !prev);
                    setSearchOpen(false);
                    setBranchMenuOpen(false);
                  }}
                  aria-expanded={megaOpen}
                  aria-controls="catalog-mega-menu"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                    megaOpen || pathname.startsWith('/produktsiya') || pathname.startsWith('/tovar')
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'text-[#0B1622] hover:bg-[#EBF4F9]/80 hover:text-[#006FAE]'
                  }`}
                >
                  Каталог
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <Link
                  href="/promyshlennost"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/promyshlennost')
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1622]'
                  }`}
                >
                  Отрасли
                </Link>
                <Link
                  href="/proizvodstvo"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/proizvodstvo')
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1622]'
                  }`}
                >
                  Производство
                </Link>
                <Link
                  href="/montazh"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/montazh')
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1622]'
                  }`}
                >
                  Монтаж
                </Link>
                <Link
                  href="/o-kompanii"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/o-kompanii') ||
                    pathname.startsWith('/novosti') ||
                    pathname.startsWith('/stati') ||
                    pathname.startsWith('/partnery') ||
                    pathname.startsWith('/vakansii')
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1622]'
                  }`}
                >
                  Компания
                </Link>
                <Link
                  href="/kontakty"
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/kontakty')
                      ? 'bg-[#EBF4F9] text-[#006FAE]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1622]'
                  }`}
                >
                  Контакты
                </Link>
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {/* Компактный выбор города и контактов в 1 клик (Baukit pill) */}
              <div className="relative hidden xl:block">
                <button
                  type="button"
                  onClick={() => {
                    setBranchMenuOpen((prev) => !prev);
                    setMegaOpen(false);
                    setSearchOpen(false);
                  }}
                  aria-expanded={branchMenuOpen}
                  aria-controls="header-branch-menu"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D5E2EC] bg-[#F4F8FB] px-3 text-xs font-semibold text-[#0B1622] transition-colors hover:border-[#006FAE] hover:bg-[#EBF4F9]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#14AB0D]" aria-hidden="true" />
                  <span className="max-w-[110px] truncate">{branch.city}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                </button>

                {branchMenuOpen && (
                  <div
                    id="header-branch-menu"
                    role="menu"
                    className="absolute right-0 top-full z-50 mt-2.5 w-72 rounded-2xl border border-[#D5E2EC] bg-white p-2 text-slate-800 shadow-[0_24px_64px_rgba(9,28,44,0.16)]"
                  >
                    <div className="mb-1.5 rounded-xl bg-[#EBF4F9] px-3 py-2.5">
                      <a
                        href={telHref}
                        className="flex items-center gap-1.5 font-mono text-sm font-bold text-[#006FAE] tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {primaryPhone}
                      </a>
                      <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#075683]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {SITE_INFO.officeHours} · Сервис 24/7
                      </p>
                    </div>
                    <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      11 городов и представительств
                    </p>
                    <div className="max-h-60 overflow-y-auto">
                      {branches.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setBranchId(item.id);
                            setBranchMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                            item.id === branch.id
                              ? 'bg-[#006FAE] font-semibold text-white'
                              : 'hover:bg-[#EBF4F9]'
                          }`}
                        >
                          <span className="truncate">{item.city}</span>
                          <span
                            className={`ml-2 shrink-0 font-mono text-[10px] ${
                              item.id === branch.id ? 'text-white/85' : 'text-slate-500'
                            }`}
                          >
                            {item.isHeadOffice ? 'Офис' : 'Филиал'}
                          </span>
                        </button>
                      ))}
                    </div>
                    <Link
                      href="/kontakty"
                      onClick={() => setBranchMenuOpen(false)}
                      className="mt-1 block rounded-lg border-t border-slate-100 px-2.5 py-2 text-xs font-semibold text-[#006FAE] hover:bg-[#EBF4F9]"
                    >
                      Все контакты и реквизиты →
                    </Link>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMegaOpen(false);
                  setBranchMenuOpen(false);
                }}
                aria-label="Поиск по каталогу"
                aria-expanded={searchOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E2EC] bg-white text-[#0B1622] transition-colors hover:border-[#006FAE] hover:bg-[#EBF4F9] hover:text-[#006FAE]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                href="/cart"
                aria-label={`Корзина запроса, позиций: ${hydrated ? totalCount : 0}`}
                className="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D5E2EC] bg-white px-2.5 text-sm font-medium text-[#0B1622] transition-colors hover:border-[#006FAE] hover:bg-[#EBF4F9] sm:px-3"
              >
                <ShoppingBag className="h-4 w-4 text-[#006FAE]" aria-hidden="true" />
                <span className="hidden sm:inline">Корзина</span>
                <span
                  className={`inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                    hydrated && totalCount > 0
                      ? 'bg-[#006FAE] text-white'
                      : 'bg-[#EBF4F9] text-[#075683]'
                  }`}
                >
                  {hydrated ? totalCount : 0}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => openQuoteModal({ subject: 'Запрос расчёта с шапки сайта' })}
                className="btn-pill hidden bg-[#0B1622] px-4 py-2 text-sm text-white hover:bg-[#006FAE] md:inline-flex"
              >
                Запросить расчёт
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Открыть меню"
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E2EC] bg-white text-[#006FAE] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Плавающая строка поиска */}
          {searchOpen && (
            <form
              onSubmit={handleSearchSubmit}
              className="mt-2 flex items-center gap-2 rounded-2xl border border-[#006FAE]/25 bg-white/98 p-2.5 shadow-[0_24px_64px_rgba(9,28,44,0.16)] backdrop-blur-xl"
            >
              <Search className="ml-2 h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                maxLength={120}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Артикул или название: HTD, DM80, uni ACB, ПВХ, Flexco..."
                aria-label="Поисковый запрос"
                className="w-full rounded-xl bg-transparent px-2 py-2 text-sm text-[#0B1622] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="btn-pill shrink-0 bg-[#006FAE] px-5 py-2 text-sm text-white hover:bg-[#075683]"
              >
                Найти
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Закрыть поиск"
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0B1622]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* Detached 3-колоночное мега-меню каталога (Chesapeake Plywood + Baukit) */}
          {megaOpen && (
            <div
              id="catalog-mega-menu"
              className="mt-2 hidden overflow-hidden rounded-2xl border border-[#D5E2EC] bg-white/98 shadow-[0_24px_64px_rgba(9,28,44,0.16)] backdrop-blur-xl lg:block"
            >
              <div className="grid grid-cols-12 divide-x divide-[#E2EAF1]">
                <div className="col-span-3 flex flex-col justify-between bg-[#F8FAFC] p-6">
                  <div>
                    <h2 className="text-base font-bold text-[#0B1622]">
                      Каталог продукции
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      17 направлений конвейерных и приводных комплектующих со склада в Москве и под заказ.
                    </p>
                    <div className="mt-5 space-y-1 text-xs">
                      <Link
                        href="/proizvodstvo"
                        onClick={() => setMegaOpen(false)}
                        className="flex items-center justify-between rounded-lg px-2.5 py-2 font-medium text-slate-700 hover:bg-white hover:text-[#006FAE]"
                      >
                        <span>Изготовление по размерам</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/montazh"
                        onClick={() => setMegaOpen(false)}
                        className="flex items-center justify-between rounded-lg px-2.5 py-2 font-medium text-slate-700 hover:bg-white hover:text-[#006FAE]"
                      >
                        <span>Выездной монтаж 24/7</span>
                        <Wrench className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/kontakty"
                        onClick={() => setMegaOpen(false)}
                        className="flex items-center justify-between rounded-lg px-2.5 py-2 font-medium text-slate-700 hover:bg-white hover:text-[#006FAE]"
                      >
                        <span>11 филиалов и контакты</span>
                        <MapPin className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <Link
                    href="/produktsiya"
                    onClick={() => setMegaOpen(false)}
                    className="btn-pill mt-6 w-full justify-between bg-[#0B1622] px-4 py-2.5 text-sm text-white hover:bg-[#006FAE]"
                  >
                    Все 17 категорий
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="col-span-6 grid grid-cols-2 gap-x-2 gap-y-1 p-5">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.id}
                      href={`/produktsiya/${category.slug}`}
                      onMouseEnter={() => setActiveCategorySlug(category.slug)}
                      onFocus={() => setActiveCategorySlug(category.slug)}
                      onClick={() => setMegaOpen(false)}
                      className={`flex items-baseline gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                        activeCategory.slug === category.slug
                          ? 'bg-[#EBF4F9] font-semibold text-[#006FAE]'
                          : 'text-slate-700 hover:bg-[#F4F8FB] hover:text-[#0B1622]'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-medium text-[#1F8FCF] tabular-nums">
                        {category.number}
                      </span>
                      <span className="truncate">{category.shortTitle}</span>
                    </Link>
                  ))}
                </div>

                <div className="col-span-3 p-5">
                  <Link
                    href={`/produktsiya/${activeCategory.slug}`}
                    onClick={() => setMegaOpen(false)}
                    className="group block overflow-hidden rounded-2xl border border-[#E2EAF1] bg-[#F8FAFC] transition-colors hover:border-[#006FAE]"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#EBF4F9]">
                      <img
                        src={assetPath(activeCategory.image)}
                        alt={activeCategory.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-mono text-[11px] font-semibold text-[#006FAE] tabular-nums">
                        Раздел {activeCategory.number}
                      </p>
                      <p className="mt-1 text-sm font-bold leading-snug text-[#0B1622]">
                        {activeCategory.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {activeCategory.shortDescription}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#006FAE]">
                        Открыть раздел
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Полноэкранное мобильное меню вне header */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2EAF1] px-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="ООО «Русконбельт»"
            >
              <RusconbeltLogo variant="light" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Закрыть меню"
              className="rounded-full border border-[#E2EAF1] p-2 text-[#0B1622] hover:bg-[#EBF4F9]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
              <input
                type="search"
                maxLength={120}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Поиск по каталогу..."
                aria-label="Поиск по каталогу"
                className="w-full rounded-full border border-[#BFD0DF] px-4 py-2 text-sm focus:border-[#006FAE] focus:outline-none"
              />
              <button
                type="submit"
                className="btn-pill shrink-0 bg-[#0B1622] px-4 py-2 text-sm text-white"
              >
                Найти
              </button>
            </form>

            <div className="divide-y divide-[#E6EEF4] border-y border-[#E2EAF1]">
              <div>
                <button
                  type="button"
                  onClick={() => setMobileCatalogOpen((prev) => !prev)}
                  aria-expanded={mobileCatalogOpen}
                  className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold text-[#0B1622]"
                >
                  <span>Каталог продукции (17)</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#006FAE] transition-transform ${
                      mobileCatalogOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileCatalogOpen && (
                  <div className="space-y-1 pb-3">
                    <Link
                      href="/produktsiya"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl bg-[#EBF4F9] px-3 py-2 text-sm font-semibold text-[#075683]"
                    >
                      Весь каталог продукции →
                    </Link>
                    {CATEGORIES.map((category) => (
                      <Link
                        key={category.id}
                        href={`/produktsiya/${category.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-baseline gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-[#F4F8FB]"
                      >
                        <span className="font-mono text-[11px] text-[#1F8FCF] tabular-nums">
                          {category.number}
                        </span>
                        <span>{category.shortTitle}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { href: '/promyshlennost', label: 'Отрасли промышленности' },
                { href: '/proizvodstvo', label: 'Производство' },
                { href: '/montazh', label: 'Монтаж и сервис 24/7' },
                { href: '/o-kompanii', label: 'О компании' },
                { href: '/novosti', label: 'Новости' },
                { href: '/stati', label: 'Технические статьи' },
                { href: '/partnery', label: 'Партнёры и сертификаты' },
                { href: '/vakansii', label: 'Вакансии' },
                { href: '/kontakty', label: 'Контакты и филиалы' },
                { href: '/cart', label: `Корзина запроса (${hydrated ? totalCount : 0})` },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-base font-medium text-[#0B1622] hover:text-[#006FAE]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#CAE0EC] bg-[#EBF4F9] p-4">
              <label
                htmlFor="mobile-branch-select"
                className="mb-1.5 block text-xs font-semibold text-[#075683]"
              >
                Ваш город / филиал
              </label>
              <select
                id="mobile-branch-select"
                value={branch.id}
                onChange={(e) => setBranchId(e.target.value)}
                className="w-full rounded-xl border border-[#BFD0DF] bg-white px-3 py-2 text-sm text-slate-900"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.city}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-slate-700">{branch.address}</p>
            </div>
          </div>

          <div className="shrink-0 space-y-2 border-t border-[#E2EAF1] bg-white p-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuoteModal({ subject: 'Запрос расчёта (мобильное меню)' });
              }}
              className="btn-pill w-full bg-[#006FAE] py-3 text-sm text-white hover:bg-[#075683]"
            >
              Запросить расчёт
            </button>
            <a
              href={telHref}
              className="btn-pill w-full border border-[#BFD0DF] bg-white py-2.5 font-mono text-sm text-[#0B1622] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#006FAE]" aria-hidden="true" />
              {primaryPhone}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
