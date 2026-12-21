'use client';

import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Clock, Building2 } from 'lucide-react';
import { useBranch } from '@/context/BranchContext';
import { SITE_INFO } from '@/data/branches';

export function BranchSwitcherClient() {
  const { branch, branches, setBranchId } = useBranch();
  const [copiedRequisites, setCopiedRequisites] = useState(false);

  const requisitesText = `${SITE_INFO.legalName}\nИНН ${SITE_INFO.inn} / КПП ${SITE_INFO.kpp}\nАдрес: ${SITE_INFO.legalAddress}\nПочтовый адрес: ${SITE_INFO.postalAddress}\nТел.: ${SITE_INFO.primaryPhone}, ${SITE_INFO.secondaryPhone}\nEmail: ${SITE_INFO.primaryEmail}`;

  async function copyRequisites() {
    try {
      await navigator.clipboard.writeText(requisitesText);
      setCopiedRequisites(true);
      window.setTimeout(() => setCopiedRequisites(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-3 text-lg font-bold text-slate-900">Выберите город</h2>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Города и филиалы">
          {branches.map((item) => {
            const active = item.id === branch.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setBranchId(item.id)}
                className={`rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#006FAE] bg-[#006FAE] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-slate-500'
                }`}
              >
                {item.city}
              </button>
            );
          })}
        </div>
      </div>

      {/* Активный филиал */}
      <div className="rounded-lg border border-slate-300 bg-white p-6 sm:p-8" role="tabpanel">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-4">
            <div>
              <span className="inline-block rounded bg-[#EBF4F9] px-2.5 py-1 text-xs font-semibold text-[#075683]">
                {branch.regionLabel}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">{branch.city}</h3>
              <p className="text-sm text-slate-600">{branch.legalName}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Адрес</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">{branch.address}</p>
                  {branch.postalAddress && (
                    <p className="mt-1 text-xs text-slate-600">Почтовый: {branch.postalAddress}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Телефоны</p>
                  <div className="mt-0.5 flex flex-col gap-1">
                    {branch.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                        className="font-mono text-sm font-semibold text-slate-900 hover:text-[#006FAE] tabular-nums"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Электронная почта</p>
                  <a
                    href={`mailto:${branch.email}`}
                    className="mt-0.5 inline-block text-sm font-semibold text-slate-900 hover:text-[#006FAE]"
                  >
                    {branch.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#006FAE]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Режим работы</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">{branch.hours}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#075683]">{branch.serviceHours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full shrink-0 rounded-md border border-slate-200 bg-slate-50 p-4 lg:w-80">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Building2 className="h-4 w-4 text-slate-600" aria-hidden="true" />
              Реквизиты головного офиса
            </div>
            <dl className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Юр. лицо</dt>
                <dd className="font-medium text-slate-900">{SITE_INFO.legalName}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">ИНН</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">{SITE_INFO.inn}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">КПП</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">{SITE_INFO.kpp}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Почтовый адрес</dt>
                <dd className="text-right font-medium text-slate-900">{SITE_INFO.postalAddress}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={copyRequisites}
              className="btn-outline mt-4 w-full justify-center py-2 text-xs"
            >
              {copiedRequisites ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
                  Реквизиты скопированы
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Скопировать реквизиты
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Сводная таблица / сетка всех 11 городов */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">Все филиалы и представительства (11)</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((item) => {
            const isSelected = item.id === branch.id;
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-lg border p-4 transition-colors ${
                  isSelected
                    ? 'border-[#006FAE] bg-[#EBF4F9]/50'
                    : 'border-slate-200 bg-white hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{item.city}</h3>
                    {item.isHeadOffice && (
                      <span className="rounded bg-[#1C1C1C] px-2 py-0.5 text-[10px] font-semibold text-white">
                        Головной офис
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.address}</p>
                  <div className="mt-3 space-y-1">
                    {item.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                        className="block font-mono text-xs font-semibold text-slate-900 hover:text-[#006FAE] tabular-nums"
                      >
                        {phone}
                      </a>
                    ))}
                    <a
                      href={`mailto:${item.email}`}
                      className="block text-xs text-slate-600 hover:text-[#006FAE]"
                    >
                      {item.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBranchId(item.id)}
                  className={`mt-4 w-full rounded-md border py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#006FAE] bg-[#006FAE] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {isSelected ? 'Выбран в шапке' : 'Выбрать этот город'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
