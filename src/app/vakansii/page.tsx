import type { Metadata } from 'next';
import { Phone, Mail } from 'lucide-react';
import { VACANCIES_INFO } from '@/data/company';
import { SITE_INFO } from '@/data/branches';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { InquiryForm } from '@/components/forms/InquiryForm';

export const metadata: Metadata = {
  title: 'Вакансии в ООО «Русконбельт»',
  description: 'Карьера и отклик на открытые вакансии в производственном, сервисном и коммерческом подразделениях ООО «Русконбельт».',
};

export default function VacanciesPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: 'О компании', href: '/o-kompanii' },
            { label: 'Вакансии' },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Вакансии
            </h1>
            <p className="text-base leading-relaxed text-slate-700">{VACANCIES_INFO.intro}</p>
            <div className="rounded-lg border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700">
              <p className="font-semibold text-slate-900">Текущий статус вакансий</p>
              <p className="mt-1.5">{VACANCIES_INFO.statusNote}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a href="tel:+74952342357" className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-900 hover:text-[#006FAE]">
                  <Phone className="h-4 w-4 text-[#006FAE]" aria-hidden="true" />
                  {SITE_INFO.primaryPhone}
                </a>
                <a href={`mailto:${SITE_INFO.primaryEmail}`} className="inline-flex items-center gap-1.5 font-medium text-slate-800 hover:text-[#006FAE]">
                  <Mail className="h-4 w-4 text-[#006FAE]" aria-hidden="true" />
                  {SITE_INFO.primaryEmail}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {VACANCIES_INFO.departments.map((dep) => (
                <div key={dep.title} className="surface-card p-4">
                  <h2 className="text-sm font-bold text-slate-900">{dep.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{dep.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <h2 className="mb-1 text-xl font-bold text-slate-900">Отправить отклик</h2>
            <p className="mb-5 text-sm text-slate-600">
              Расскажите кратко об опыте работы и интересующем направлении.
            </p>
            <InquiryForm subject="Отклик на вакансию" submitLabel="Отправить отклик" />
          </div>
        </div>
      </div>
    </div>
  );
}
