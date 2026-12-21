import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BranchSwitcherClient } from '@/components/contacts/BranchSwitcherClient';
import { InquiryForm } from '@/components/forms/InquiryForm';

export const metadata: Metadata = {
  title: 'Контакты и филиалы в 11 городах',
  description:
    'Адреса, телефоны, режим работы и реквизиты ООО «Русконбельт». Офисы и представители в Москве, Санкт-Петербурге, Самаре, Казани, Краснодаре, Екатеринбурге, Новосибирске, Уфе, Пензе, Ростове-на-Дону и Минске.',
};

export default function ContactsPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Контакты и филиалы' }]} />

        <div className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Контакты и филиалы
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Переключайтесь между городами, чтобы увидеть адрес, телефоны и электронную почту нужного офиса или представительства.
          </p>
        </div>

        <BranchSwitcherClient />

        <section className="mt-12 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Написать в ООО «Русконбельт»</h2>
          <p className="mt-1.5 mb-6 text-sm text-slate-600">
            Выберите город, укажите контакты и опишите задачу — мы подготовим расчёт или организуем выезд инженера.
          </p>
          <InquiryForm subject="Обращение со страницы Контакты" />
        </section>
      </div>
    </div>
  );
}
