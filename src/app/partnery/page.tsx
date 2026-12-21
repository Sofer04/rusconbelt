import type { Metadata } from 'next';
import { Award } from 'lucide-react';
import { PARTNERS, CERTIFICATES } from '@/data/company';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Партнёры, бренды и сертификаты',
  description:
    'Официальные бренды и технологические партнёры ООО «Русконбельт»: Interroll, Continental, Ammeraal Beltech, Unichains, Sedis, Tsubaki, Flexco, Behabelt, Murtfeldt, Fondmetali.',
};

export default function PartnersPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'О компании', href: '/o-kompanii' },
            { label: 'Партнёры и сертификаты' },
          ]}
        />

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Партнёры и сертификаты
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Работаем с ведущими производителями конвейерных лент, приводных ремней, цепей, роликов и соединителей.
        </p>

        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map((partner) => (
            <div key={partner.name} className="surface-card p-5">
              <h2 className="text-lg font-bold text-slate-900">{partner.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {partner.specialization}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Сертификаты партнёров</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Копии оригинальных сертификатов предоставляются по запросу при оформлении коммерческого предложения.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <div key={cert.id} className="surface-card flex items-start gap-3.5 p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#EBF4F9] text-[#006FAE]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs font-semibold text-[#075683]">{cert.brand}</p>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900">{cert.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{cert.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
