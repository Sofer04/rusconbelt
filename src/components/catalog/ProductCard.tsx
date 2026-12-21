import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/data/products';
import { AddToCartButton } from './AddToCartButton';
import { QuoteButton } from '@/components/forms/QuoteButton';
import { assetPath } from '@/lib/assetPath';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2EAF1] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#006FAE]/50 hover:shadow-[0_18px_40px_rgba(9,28,44,0.08)]">
      <Link
        href={`/tovar/${product.slug}`}
        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-[#EBF0F5] bg-white p-5"
      >
        <img
          src={assetPath(product.image)}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#F1F5F9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0B1622]">
          {product.sku}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-500">{product.brand}</span>
          <span className="rounded-full bg-[#EBF4F9] px-2.5 py-0.5 font-semibold text-[#075683]">
            По запросу
          </span>
        </div>

        <h3 className="text-base font-bold leading-snug tracking-tight text-[#0B1622] sm:text-[17px]">
          <Link href={`/tovar/${product.slug}`} className="transition-colors hover:text-[#006FAE]">
            {product.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        {product.keySpecs.length > 0 && (
          <dl className="mt-4 grid grid-cols-1 gap-1.5 border-t border-[#EBF0F5] pt-3.5 text-xs">
            {product.keySpecs.slice(0, 3).map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-2">
                <dt className="text-slate-500">{spec.label}</dt>
                <dd className="text-right font-mono font-medium text-[#0B1622] tabular-nums">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <div className="grid grid-cols-2 gap-2">
            <AddToCartButton
              product={product}
              label="В корзину"
              className="btn-pill border border-[#BFD0DF] bg-white px-2.5 py-2.5 text-xs text-[#0B1622] hover:border-[#006FAE] hover:bg-[#EBF4F9]"
            />
            <QuoteButton
              productTitle={product.title}
              className="btn-pill bg-[#006FAE] px-2.5 py-2.5 text-xs text-white hover:bg-[#075683]"
            >
              Запросить цену
            </QuoteButton>
          </div>
          <Link
            href={`/tovar/${product.slug}`}
            className="inline-flex items-center justify-center gap-1 py-1 text-xs font-medium text-slate-500 transition-colors hover:text-[#006FAE]"
          >
            Характеристики
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
