import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, dark = false }: { items: BreadcrumbItem[]; dark?: boolean }) {
  return (
    <nav aria-label="Хлебные крошки" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors ${dark ? 'hover:text-white' : 'hover:text-[#006FAE]'}`}
          >
            Главная
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className={`transition-colors ${dark ? 'hover:text-white' : 'hover:text-[#006FAE]'}`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? 'font-medium text-white' : 'font-medium text-slate-900'} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
