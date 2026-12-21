'use client';

import Link from 'next/link';
import { Check, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function CartToast() {
  const { lastAddedTitle, dismissToast } = useCart();

  if (!lastAddedTitle) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm items-start gap-3 rounded-lg border border-slate-700 bg-[#1C1C1C] p-4 text-white shadow-xl"
    >
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-600">
        <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-semibold">Добавлено в корзину запроса</p>
        <p className="mt-0.5 truncate text-slate-300">{lastAddedTitle}</p>
        <Link
          href="/cart"
          onClick={dismissToast}
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#63C5FA] hover:text-[#8FD8FF]"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          Перейти в корзину
        </Link>
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Скрыть уведомление"
        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
