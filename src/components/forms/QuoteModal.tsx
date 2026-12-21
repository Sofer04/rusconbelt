'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useQuoteModal } from '@/context/QuoteModalContext';
import { InquiryForm } from './InquiryForm';

export function QuoteModal() {
  const { isOpen, options, closeQuoteModal } = useQuoteModal();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuoteModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeQuoteModal]);

  if (!isOpen) return null;

  const subject = options.productTitle
    ? `Запрос цены: ${options.productTitle}`
    : options.subject || 'Запрос расчёта';

  const initialMessage =
    options.message ||
    (options.productTitle ? `Интересует позиция: ${options.productTitle}. Прошу уточнить цену и сроки.` : '');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1C1C]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuoteModal();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-lg border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="quote-modal-title" className="text-xl font-bold tracking-tight text-slate-900">
              {options.productTitle ? 'Запросить цену' : 'Запросить расчёт'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {options.productTitle
                ? options.productTitle
                : 'Подберём комплектующие по параметрам линии или рассчитаем изготовление.'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            aria-label="Закрыть окно заявки"
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <InquiryForm subject={subject} initialMessage={initialMessage} compact />
      </div>
    </div>
  );
}
