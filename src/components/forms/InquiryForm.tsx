'use client';

import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { useBranch } from '@/context/BranchContext';
import { SITE_INFO } from '@/data/branches';
import type { CartItem } from '@/context/CartContext';

interface InquiryFormProps {
  subject?: string;
  initialMessage?: string;
  cartItems?: CartItem[];
  onProductionSuccess?: () => void;
  submitLabel?: string;
  compact?: boolean;
  showCitySelect?: boolean;
}

interface FieldErrors {
  name?: string;
  contact?: string;
  email?: string;
  phone?: string;
  consent?: string;
}

interface TestResult {
  name: string;
  phone?: string;
  email?: string;
  city?: string;
  subject: string;
  itemsCount: number;
}

export function InquiryForm({
  subject = 'Запрос расчёта',
  initialMessage = '',
  cartItems,
  onProductionSuccess,
  submitLabel = 'Отправить запрос',
  compact = false,
  showCitySelect = true,
}: InquiryFormProps) {
  const formId = useId();
  const { branch, branches } = useBranch();

  const [formMode, setFormMode] = useState<'loading' | 'test' | 'production'>('loading');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState(branch.city);
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [productionSuccess, setProductionSuccess] = useState<string | null>(null);

  useEffect(() => {
    setCity(branch.city);
  }, [branch.city]);

  useEffect(() => {
    setMessage(initialMessage);
  }, [initialMessage]);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true') {
      setFormMode('test');
      return;
    }
    let active = true;
    fetch('/api/inquiry')
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setFormMode(data.mode === 'production' ? 'production' : 'test');
      })
      .catch(() => {
        if (!active) return;
        setFormMode('test');
      });
    return () => {
      active = false;
    };
  }, []);

  function validateClient(): FieldErrors {
    const next: FieldErrors = {};
    const phoneDigits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      next.name = 'Укажите имя (минимум 2 символа).';
    }
    if (!phone.trim() && !email.trim()) {
      next.contact = 'Укажите телефон или электронную почту для ответа.';
    } else {
      if (phone.trim() && phoneDigits.length < 10) {
        next.phone = 'Введите корректный номер телефона (минимум 10 цифр).';
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        next.email = 'Введите корректный адрес электронной почты.';
      }
    }
    if (!consent) {
      next.consent = 'Подтвердите согласие с политикой обработки персональных данных.';
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setTestResult(null);
    setProductionSuccess(null);

    const clientErrors = validateClient();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      return;
    }

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true') {
      if (website.trim()) return;
      setTestResult({
        name: name.trim(),
        phone: phone.trim() || undefined,
        email: email.trim() || undefined,
        city,
        subject,
        itemsCount: cartItems?.length ?? 0,
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          company: company.trim(),
          city,
          subject,
          message: message.trim(),
          website,
          consent,
          items: cartItems?.map((item) => ({
            sku: item.sku,
            title: item.title,
            quantity: item.quantity,
            comment: item.comment,
          })),
        }),
      });

      const data = await res.json();

      if (data.mode === 'validation' && data.errors) {
        setErrors(data.errors);
        return;
      }

      if (data.mode === 'test' && data.validated) {
        setTestResult(data.payloadSummary);
        return;
      }

      if (data.mode === 'production' && data.ok === true && res.ok) {
        setProductionSuccess(data.message || 'Заявка успешно отправлена.');
        setName('');
        setPhone('');
        setEmail('');
        setCompany('');
        setMessage('');
        setConsent(false);
        onProductionSuccess?.();
        return;
      }

      setServerError(
        data.message ||
          `Не удалось отправить заявку. Пожалуйста, позвоните: ${SITE_INFO.primaryPhone} или напишите на ${SITE_INFO.primaryEmail}.`
      );
    } catch {
      setServerError(
        `Ошибка сети при отправке формы. Пожалуйста, свяжитесь с нами по телефону ${SITE_INFO.primaryPhone} или по почте ${SITE_INFO.primaryEmail}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {formMode === 'test' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-950"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p className="leading-snug">
            <strong className="font-semibold">Тестовый режим формы.</strong> Серверный адрес приёма заявок не подключён — поля проверяются, но реальные заявки в компанию не отправляются.
          </p>
        </div>
      )}

      {productionSuccess && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-green-300 bg-green-50 p-4 text-sm text-green-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">Заявка успешно отправлена</p>
            <p className="mt-1 text-green-900">{productionSuccess}</p>
          </div>
        </div>
      )}

      {testResult && (
        <div
          role="status"
          className="rounded-md border border-amber-400 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                Данные проверены в тестовом режиме — реальная заявка не отправлена
              </p>
              <p className="mt-1 leading-relaxed text-amber-900">
                Чтобы направить запрос в ООО «Русконбельт», позвоните по телефону{' '}
                <a href={`tel:${SITE_INFO.primaryPhone.replace(/[^\d+]/g, '')}`} className="font-semibold underline">
                  {SITE_INFO.primaryPhone}
                </a>{' '}
                или напишите на{' '}
                <a href={`mailto:${SITE_INFO.primaryEmail}`} className="font-semibold underline">
                  {SITE_INFO.primaryEmail}
                </a>
                .
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 border-t border-amber-200 pt-2.5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-amber-800">Тема:</dt>
                  <dd className="font-medium">{testResult.subject}</dd>
                </div>
                <div>
                  <dt className="text-amber-800">Контактное лицо:</dt>
                  <dd className="font-medium">{testResult.name}</dd>
                </div>
                {testResult.phone && (
                  <div>
                    <dt className="text-amber-800">Телефон:</dt>
                    <dd className="font-medium font-mono">{testResult.phone}</dd>
                  </div>
                )}
                {testResult.email && (
                  <div>
                    <dt className="text-amber-800">Email:</dt>
                    <dd className="font-medium">{testResult.email}</dd>
                  </div>
                )}
                {testResult.city && (
                  <div>
                    <dt className="text-amber-800">Город:</dt>
                    <dd className="font-medium">{testResult.city}</dd>
                  </div>
                )}
                {testResult.itemsCount > 0 && (
                  <div>
                    <dt className="text-amber-800">Позиций из корзины:</dt>
                    <dd className="font-medium font-mono">{testResult.itemsCount}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Не заполняйте это поле</label>
        <input
          id={`${formId}-website`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className={compact ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div>
          <label htmlFor={`${formId}-name`} className="mb-1.5 block text-sm font-medium text-slate-800">
            Имя и фамилия <span className="text-[#006FAE]">*</span>
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            placeholder="Иван Петров"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#006FAE] focus:outline-none"
          />
          {errors.name && (
            <p id={`${formId}-name-err`} className="mt-1 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-company`} className="mb-1.5 block text-sm font-medium text-slate-800">
            Организация
          </label>
          <input
            id={`${formId}-company`}
            type="text"
            autoComplete="organization"
            maxLength={160}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Название предприятия"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#006FAE] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="mb-1.5 block text-sm font-medium text-slate-800">
            Телефон
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            maxLength={32}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone || errors.contact) {
                setErrors((prev) => ({ ...prev, phone: undefined, contact: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.phone || errors.contact)}
            aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            placeholder="+7 (___) ___-__-__"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#006FAE] focus:outline-none"
          />
          {errors.phone && (
            <p id={`${formId}-phone-err`} className="mt-1 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="mb-1.5 block text-sm font-medium text-slate-800">
            Электронная почта
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            autoComplete="email"
            maxLength={160}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email || errors.contact) {
                setErrors((prev) => ({ ...prev, email: undefined, contact: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.email || errors.contact)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            placeholder="name@company.ru"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#006FAE] focus:outline-none"
          />
          {errors.email && (
            <p id={`${formId}-email-err`} className="mt-1 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {errors.contact && (
        <p className="text-xs font-medium text-red-700">{errors.contact}</p>
      )}

      {showCitySelect && (
        <div>
          <label htmlFor={`${formId}-city`} className="mb-1.5 block text-sm font-medium text-slate-800">
            Город / филиал
          </label>
          <select
            id={`${formId}-city`}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-[#006FAE] focus:outline-none"
          >
            {branches.map((b) => (
              <option key={b.id} value={b.city}>
                {b.city}
              </option>
            ))}
            <option value="Другой город">Другой город</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${formId}-message`} className="mb-1.5 block text-sm font-medium text-slate-800">
          Комментарий, размеры или артикул
        </label>
        <textarea
          id={`${formId}-message`}
          rows={compact ? 3 : 4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Например: ширина 600 мм, длина кольца 4200 мм, пищевое исполнение, нужен выездной монтаж..."
          className="w-full resize-y rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#006FAE] focus:outline-none"
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
            }}
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#006FAE]"
          />
          <span>
            Я согласен на обработку персональных данных в соответствии с{' '}
            <Link href="/policy" className="font-medium text-slate-900 underline underline-offset-2 hover:text-[#006FAE]">
              политикой конфиденциальности
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs font-medium text-red-700">{errors.consent}</p>}
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Проверка данных...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}
