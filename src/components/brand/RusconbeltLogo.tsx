import { assetPath } from '@/lib/assetPath';

interface RusconbeltLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function RusconbeltLogo({ variant = 'light', className = '' }: RusconbeltLogoProps) {
  if (variant === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-md bg-white px-3 py-1.5 ${className}`}
      >
        <img
          src={assetPath('/images/logo-rusconbelt.png')}
          alt="ООО «Русконбельт» — Всё для конвейера"
          width={2988}
          height={528}
          className="h-7 w-auto sm:h-8"
        />
      </span>
    );
  }

  return (
    <img
      src={assetPath('/images/logo-rusconbelt.png')}
      alt="ООО «Русконбельт» — Всё для конвейера"
      width={2988}
      height={528}
      className={`h-7 w-auto sm:h-9 ${className}`}
    />
  );
}
