import { assetPath } from '@/lib/assetPath';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCTION_DATA } from '@/data/services';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { InquiryForm } from '@/components/forms/InquiryForm';

export const metadata: Metadata = {
  title: 'Производство конвейерных лент и ремней на заказ в Москве',
  description:
    'Собственный производственный цех с 1996 года: резка, сварка на прессах 100–4000 мм, двусторонняя приварка направляющих до 3000 мм, гофроборта, шлифовка и перфорация.',
};

export default function ProductionPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Производство' }]} />

        {/* Индустриальный сплит-герой (референс Kraftline в фирменном #006FAE + #1C1C1C) */}
        <section className="overflow-hidden border border-[#1C1C1C] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#006FAE] p-7 text-white sm:p-10 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#D8EFFA]">
                  {'<< С 1996 ГОДА << ПРЕССЫ 100–4000 ММ << МОСКВА <<'}
                </p>
                <h1 className="mt-4 text-2xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
                  Производство{' '}
                  <span className="inline-block bg-[#1C1C1C] px-2 py-0.5 text-white">
                    лент и ремней
                  </span>
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#EBF6FC] sm:text-base">
                  {PRODUCTION_DATA.subtitle}
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/25 pt-6">
                {PRODUCTION_DATA.keyParams.map((param) => (
                  <div key={param.label}>
                    <p className="font-mono text-lg font-bold tabular-nums">{param.value}</p>
                    <p className="mt-0.5 text-xs text-[#D8EFFA]">{param.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="min-h-[280px] border-t border-[#1C1C1C] bg-[#1C1C1C] lg:col-span-6 lg:border-l lg:border-t-0">
              <img
                src={assetPath(PRODUCTION_DATA.image)}
                alt="Цех производства и вулканизации конвейерных лент ООО Русконбельт"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="border-t border-[#1C1C1C] bg-[#1C1C1C] px-6 py-2.5 text-center font-mono text-[11px] uppercase tracking-wider text-[#E2EFF7]">
            Европейское оборудование · Двусторонняя приварка до 3000 мм · Обязательная гарантия качества
          </div>
        </section>

        {/* Перечень производственных работ */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Выполняемые работы
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTION_DATA.works.map((work) => (
              <div key={work.title} className="surface-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{work.title}</h3>
                    {work.metric && (
                      <span className="shrink-0 rounded bg-[#EBF4F9] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#075683] tabular-nums">
                        {work.metric}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{work.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Преимущества и переход к монтажу */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-slate-900">Оборудование и контроль качества</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {PRODUCTION_DATA.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#006FAE]" aria-hidden="true" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              <Link href="/produktsiya/konveyernye-lenty" className="btn-outline text-sm">
                Конвейерные ленты
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/montazh" className="btn-secondary text-sm">
                Монтаж и сервис 24/7
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-xl font-bold text-slate-900">Заявка на изготовление</h2>
            <p className="mt-1 mb-4 text-xs text-slate-600">
              Укажите тип ленты, ширину, длину, наличие профилей, гофроборта или перфорации.
            </p>
            <InquiryForm subject="Заявка на производство ленты / ремня" compact />
          </div>
        </section>
      </div>
    </div>
  );
}
