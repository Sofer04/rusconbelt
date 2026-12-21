import type { Metadata } from 'next';
import { SITE_INFO } from '@/data/branches';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Политика обработки персональных данных',
  description: 'Порядок обработки и защиты персональных данных пользователей сайта ООО «Русконбельт».',
};

export default function PolicyPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page max-w-3xl">
        <Breadcrumbs items={[{ label: 'Политика конфиденциальности' }]} />
        <article className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-9 sm:text-base">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Политика обработки персональных данных
          </h1>
          <p>
            Настоящая политика определяет порядок обработки и защиты персональных данных, предоставляемых пользователями сайта {SITE_INFO.legalName} (ИНН {SITE_INFO.inn}, КПП {SITE_INFO.kpp}, адрес: {SITE_INFO.legalAddress}).
          </p>
          <h2 className="text-lg font-bold text-slate-900">1. Какие данные обрабатываются</h2>
          <p>
            При заполнении форм обратной связи и запроса расчёта пользователь может указать имя, название организации, контактный телефон, адрес электронной почты, город и текст сообщения.
          </p>
          <h2 className="text-lg font-bold text-slate-900">2. Цели обработки</h2>
          <p>
            Данные используются исключительно для подготовки коммерческих предложений, технических консультаций, организации выездного монтажа и обратной связи по обращениям.
          </p>
          <h2 className="text-lg font-bold text-slate-900">3. Контакты по вопросам персональных данных</h2>
          <p>
            По вопросам уточнения или удаления данных вы можете обратиться по электронной почте{' '}
            <a href={`mailto:${SITE_INFO.primaryEmail}`} className="font-semibold text-[#006FAE] underline">
              {SITE_INFO.primaryEmail}
            </a>{' '}
            или по телефону {SITE_INFO.primaryPhone}.
          </p>
        </article>
      </div>
    </div>
  );
}
