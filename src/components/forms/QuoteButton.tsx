'use client';

import { useQuoteModal } from '@/context/QuoteModalContext';

interface QuoteButtonProps {
  children: React.ReactNode;
  className?: string;
  subject?: string;
  productTitle?: string;
  message?: string;
}

export function QuoteButton({
  children,
  className = 'btn-primary',
  subject,
  productTitle,
  message,
}: QuoteButtonProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <button
      type="button"
      onClick={() => openQuoteModal({ subject, productTitle, message })}
      className={className}
    >
      {children}
    </button>
  );
}
