'use client';

import { assetPath } from '@/lib/assetPath';

import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { InquiryForm } from '@/components/forms/InquiryForm';

export function CartClient() {
  const { items, totalCount, hydrated, updateQuantity, updateComment, removeItem, clearCart } =
    useCart();

  if (!hydrated) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-8 text-sm text-slate-600">
        Загрузка корзины запроса...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900">Корзина запроса пуста</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Добавьте интересующие конвейерные ленты, приводные ремни, цепи или мотор-барабаны из каталога, чтобы запросить единое коммерческое предложение.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/produktsiya" className="btn-primary text-sm">
            Перейти в каталог
          </Link>
          <Link href="/search" className="btn-outline text-sm">
            Поиск по артикулу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-900">
            Позиций в запросе:{' '}
            <span className="font-mono tabular-nums">{items.length}</span> (единиц:{' '}
            <span className="font-mono tabular-nums">{totalCount}</span>)
          </p>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-red-700"
          >
            Очистить корзину
          </button>
        </div>

        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.id} className="surface-card p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href={`/tovar/${item.slug}`}
                  className="h-24 w-full shrink-0 overflow-hidden rounded-md bg-slate-100 sm:w-28"
                >
                  <img src={assetPath(item.image)} alt={item.title} className="h-full w-full object-cover" />
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#006FAE]">{item.sku}</p>
                      <h3 className="text-base font-bold text-slate-900">
                        <Link href={`/tovar/${item.slug}`} className="hover:text-[#006FAE]">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-slate-500">{item.brand} · Стоимость по запросу</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Удалить ${item.title}`}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div>
                      <span className="mb-1 block text-xs font-medium text-slate-600">
                        Количество
                      </span>
                      <div className="inline-flex items-center rounded-md border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Уменьшить количество"
                          className="p-2 text-slate-600 hover:bg-slate-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={9999}
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                          aria-label={`Количество для ${item.title}`}
                          className="w-14 border-x border-slate-200 py-1.5 text-center font-mono text-sm font-semibold text-slate-900 tabular-nums focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Увеличить количество"
                          className="p-2 text-slate-600 hover:bg-slate-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex-1">
                      <label
                        htmlFor={`comment-${item.id}`}
                        className="mb-1 block text-xs font-medium text-slate-600"
                      >
                        Комментарий (ширина, длина, стыковка)
                      </label>
                      <input
                        id={`comment-${item.id}`}
                        type="text"
                        maxLength={500}
                        value={item.comment}
                        onChange={(e) => updateComment(item.id, e.target.value)}
                        placeholder="Например: ширина 500 мм, в кольцо..."
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#006FAE] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5">
        <div className="sticky top-28 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">Оформить запрос КП</h2>
          <p className="mt-1 mb-5 text-sm text-slate-600">
            В заявку автоматически войдут все {items.length} поз. ({totalCount} ед.) с вашими комментариями. Стоимость и наличие рассчитываются индивидуально.
          </p>
          <InquiryForm
            subject={`Запрос КП из корзины (${items.length} поз., ${totalCount} ед.)`}
            cartItems={items}
            onProductionSuccess={clearCart}
            submitLabel="Отправить запрос на расчёт"
            compact
          />
        </div>
      </div>
    </div>
  );
}
