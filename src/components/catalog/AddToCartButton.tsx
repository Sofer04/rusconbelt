'use client';

import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/products';

interface AddToCartButtonProps {
  product: Product;
  label?: string;
  className?: string;
}

export function AddToCartButton({
  product,
  label = 'В корзину запроса',
  className = 'btn-secondary',
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      sku: product.sku,
      title: product.title,
      brand: product.brand,
      image: product.image,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {added ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          Добавлено
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}
