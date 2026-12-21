'use client';

import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone, Wrench } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { SITE_INFO } from '@/data/branches';
import { useBranch } from '@/context/BranchContext';
import { useQuoteModal } from '@/context/QuoteModalContext';
import { RusconbeltLogo } from '@/components/brand/RusconbeltLogo';

export function SiteFooter() {
  const { branch } = useBranch();
  const { openQuoteModal } = useQuoteModal();
  const primaryPhone = branch.phones[0] ?? SITE_INFO.primaryPhone;

  return (
    <footer className="bg-[#181C20] text-[#C6C6C6]">
      <div className="container-page py-14 lg:py-16">
        {/* Верхний современный контактный блок */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#63C5FA]">
              {branch.city} · {SITE_INFO.officeHours} · Сервис 24/7
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
              <a
                href={`tel:${primaryPhone.replace(/[^\d+]/g, '')}`}
                className="font-mono text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#63C5FA] tabular-nums sm:text-3xl"
              >
                {primaryPhone}
              </a>
              <a
                href={`mailto:${branch.email}`}
                className="text-lg font-medium text-slate-300 transition-colors hover:text-white sm:text-xl"
              >
                {branch.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openQuoteModal({ subject: 'Запрос расчёта (футер)' })}
            className="btn-pill shrink-0 bg-[#006FAE] px-6 py-3.5 text-sm text-white hover:bg-[#1F8FCF]"
          >
            Запросить расчёт
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="ООО «Русконбельт» — на главную" className="inline-block">
              <RusconbeltLogo variant="dark" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Производство конвейерных лент, поставка приводных ремней, цепей, мотор-барабанов Interroll и выездной сервис по всей России с 1996 года.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p className="flex items-start gap-2 text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#63C5FA]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">{branch.city}:</strong>{' '}
                  <span className="text-slate-300">{branch.address}</span>
                </span>
              </p>
              <p className="flex items-center gap-2 text-xs text-[#8FD8FF]">
                <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {SITE_INFO.serviceHours}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Основные категории</h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/produktsiya/${cat.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {cat.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/produktsiya" className="font-semibold text-[#63C5FA] hover:text-[#BAE6FD]">
                  Все 17 категорий →
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Услуги и отрасли</h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li><Link href="/proizvodstvo" className="text-slate-400 hover:text-white">Производство</Link></li>
              <li><Link href="/montazh" className="text-slate-400 hover:text-white">Монтаж и сервис</Link></li>
              <li><Link href="/promyshlennost" className="text-slate-400 hover:text-white">Все отрасли</Link></li>
              <li><Link href="/promyshlennost/pishchevaya-promyshlennost" className="text-slate-400 hover:text-white">Пищевая отрасль</Link></li>
              <li><Link href="/promyshlennost/logistika-pochta" className="text-slate-400 hover:text-white">Логистика и почта</Link></li>
              <li><Link href="/promyshlennost/aeroporty" className="text-slate-400 hover:text-white">Аэропорты</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Компания</h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li><Link href="/o-kompanii" className="text-slate-400 hover:text-white">О компании</Link></li>
              <li><Link href="/novosti" className="text-slate-400 hover:text-white">Новости</Link></li>
              <li><Link href="/stati" className="text-slate-400 hover:text-white">Технические статьи</Link></li>
              <li><Link href="/partnery" className="text-slate-400 hover:text-white">Партнёры и сертификаты</Link></li>
              <li><Link href="/vakansii" className="text-slate-400 hover:text-white">Вакансии</Link></li>
              <li><Link href="/kontakty" className="text-slate-400 hover:text-white">Контакты и филиалы (11)</Link></li>
              <li><Link href="/search" className="text-slate-400 hover:text-white">Поиск по каталогу</Link></li>
              <li><Link href="/cart" className="text-slate-400 hover:text-white">Корзина запроса</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {SITE_INFO.legalName}. Все права защищены.</p>
            <p className="font-mono text-[11px] text-slate-500">
              ИНН {SITE_INFO.inn} · КПП {SITE_INFO.kpp} · {SITE_INFO.postalAddress}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${primaryPhone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-1 hover:text-white">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {primaryPhone}
            </a>
            <a href={`mailto:${branch.email}`} className="inline-flex items-center gap-1 hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {branch.email}
            </a>
            <Link href="/policy" className="hover:text-white">
              Политика конфиденциальности
            </Link>
            <a href="/sitemap.xml" className="hover:text-white">
              sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
