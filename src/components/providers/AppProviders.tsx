'use client';

import { BranchProvider } from '@/context/BranchContext';
import { CartProvider } from '@/context/CartContext';
import { QuoteModalProvider } from '@/context/QuoteModalContext';
import { QuoteModal } from '@/components/forms/QuoteModal';
import { CartToast } from '@/components/ui/CartToast';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <BranchProvider>
      <CartProvider>
        <QuoteModalProvider>
          {children}
          <QuoteModal />
          <CartToast />
        </QuoteModalProvider>
      </CartProvider>
    </BranchProvider>
  );
}
