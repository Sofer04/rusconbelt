'use client';

import { createContext, useContext, useState, useCallback } from 'react';

interface QuoteModalOptions {
  subject?: string;
  productTitle?: string;
  message?: string;
}

interface QuoteModalContextValue {
  isOpen: boolean;
  options: QuoteModalOptions;
  openQuoteModal: (options?: QuoteModalOptions) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<QuoteModalOptions>({});

  const openQuoteModal = useCallback((opts?: QuoteModalOptions) => {
    setOptions(opts ?? {});
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteModalContext.Provider value={{ isOpen, options, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error('useQuoteModal must be used within QuoteModalProvider');
  return ctx;
}
