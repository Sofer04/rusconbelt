import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CartClient } from '@/components/cart/CartClient';

export const metadata: Metadata = {
  title: 'Корзина запроса',
  description: 'Сформируйте список конвейерных лент, ремней и комплектующих для запроса коммерческого предложения в ООО «Русконбельт».',
};

export default function CartPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <Breadcrumbs items={[{ label: 'Корзина запроса' }]} />
        <div className="mb-7 max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Корзина запроса
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Уточните количество и параметры по каждой позиции, затем отправьте запрос — менеджер рассчитает стоимость и сроки поставки.
          </p>
        </div>
        <CartClient />
      </div>
    </div>
  );
}
