import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award, Briefcase, Check, FileText, Newspaper } from 'lucide-react';
import { COMPANY_ABOUT, NEWS_ITEMS, ARTICLES, PARTNERS, CERTIFICATES } from '@/data/company';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = {
  title: 'О компании ООО «Русконбельт»',
  description:
    'История, производственный цикл, новости, технические статьи, партнёры, сертификаты и вакансии компании ООО «Русконбельт».',
};

export default function AboutPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'О компании' }]} />

        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            О компании ООО «Русконбельт»
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            {COMPANY_ABOUT.lead}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {COMPANY_ABOUT.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {COMPANY_ABOUT.facts.map((fact) => (
            <div key={fact.label} className="surface-card p-5">
              <p className="font-mono text-2xl font-bold text-[#006FAE] tabular-nums sm:text-3xl">
                {fact.value}
              </p>
              <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">{fact.label}</p>
            </div>
          ))}
        </div>

        <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Полный технологический цикл</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-700 md:grid-cols-2">
            {COMPANY_ABOUT.cycle.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Подразделы компании */}
        <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: '/novosti',
              icon: Newspaper,
              title: 'Новости',
              count: `${NEWS_ITEMS.length} публ.`,
              desc: 'Участие в выставках, складские новинки и сервисные обновления.',
            },
            {
              href: '/stati',
              icon: FileText,
              title: 'Технические статьи',
              count: `${ARTICLES.length} статьи`,
              desc: 'Практические материалы по цепям, стыковке лент и мотор-барабанам.',
            },
            {
              href: '/partnery',
              icon: Award,
              title: 'Партнёры и сертификаты',
              count: `${PARTNERS.length} брендов · ${CERTIFICATES.length} серт.`,
              desc: 'Технологические партнёры и официальные сертификаты.',
            },
            {
              href: '/vakansii',
              icon: Briefcase,
              title: 'Вакансии',
              count: 'Отдел кадров',
              desc: 'Информация о работе в команде и форма для отправки отклика.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="surface-card group flex flex-col justify-between p-5 transition-colors hover:border-[#006FAE]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-slate-900 group-hover:bg-[#EBF4F9] group-hover:text-[#006FAE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">{card.count}</span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#006FAE]">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#006FAE]">
                  Открыть раздел
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </section>
      </div>
    </div>
  );
}
