import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { MOUNTING_DATA } from '@/data/services';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { InquiryForm } from '@/components/forms/InquiryForm';

export const metadata: Metadata = {
  title: 'Монтаж и круглосуточный сервис конвейерных лент 24/7',
  description:
    'Выездной монтаж, горячая и холодная вулканизация, установка замков, шеф-монтаж по всей России 24/7 и авторизованный сервис мотор-барабанов Interroll.',
};

export default function MountingPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Монтаж и сервис 24/7' }]} />

        {/* Индустриальный сплит-герой (референс Kraftline) */}
        <section className="overflow-hidden border border-[#1C1C1C] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#1C1C1C] p-7 text-white sm:p-10 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#63C5FA]">
                  {'<< СЕРВИС 24/7 << ВЫЕЗД ПО РОССИИ << INTERROLL <<'}
                </p>
                <h1 className="mt-4 text-2xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
                  Монтаж и сервис{' '}
                  <span className="inline-block bg-[#006FAE] px-2 py-0.5 text-white">
                    24/7
                  </span>
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#E2EFF7] sm:text-base">
                  {MOUNTING_DATA.subtitle}
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/20 pt-6">
                {MOUNTING_DATA.keyParams.map((param) => (
                  <div key={param.label}>
                    <p className="font-mono text-lg font-bold text-[#63C5FA] tabular-nums">{param.value}</p>
                    <p className="mt-0.5 text-xs text-slate-300">{param.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="min-h-[280px] border-t border-[#1C1C1C] bg-[#1C1C1C] lg:col-span-6 lg:border-l lg:border-t-0">
              <img
                src={assetPath(MOUNTING_DATA.image)}
                alt="Выездной инженер сервисной службы выполняет стыковку конвейерной ленты"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="border-t border-[#1C1C1C] bg-[#006FAE] px-6 py-2.5 text-center font-mono text-[11px] uppercase tracking-wider text-white">
            От Калининграда до Сахалина · Горячая и холодная вулканизация · Установка замков Flexco и Alligator
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Сервисные работы</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {MOUNTING_DATA.works.map((work) => (
              <div key={work.title} className="surface-card p-6">
                <h3 className="text-base font-bold text-slate-900">{work.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{work.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Блок авторизованного сервиса Interroll */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#EBF4F9] text-[#006FAE]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
              {MOUNTING_DATA.interrollService.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {MOUNTING_DATA.interrollService.description}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-800">
              {MOUNTING_DATA.interrollService.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/produktsiya/roliki-motor-barabany"
              className="btn-outline mt-6 inline-flex text-sm"
            >
              Перейти к мотор-барабанам Interroll
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-xl font-bold text-slate-900">Вызвать сервисную бригаду</h2>
            <p className="mt-1 mb-4 text-xs text-slate-600">
              Укажите город, тип ленты или оборудования, ширину и желаемые сроки выезда.
            </p>
            <InquiryForm subject="Заявка на монтаж / сервис 24/7" compact />
          </div>
        </section>
      </div>
    </div>
  );
}
