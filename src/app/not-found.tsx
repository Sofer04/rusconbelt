import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="py-16 sm:py-24">
      <div className="container-page max-w-2xl text-center">
        <p className="font-mono text-6xl font-bold text-[#006FAE] tabular-nums sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Страница не найдена
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Возможно, ссылка устарела или адрес введён с опечаткой. Воспользуйтесь поиском по каталогу или перейдите в один из основных разделов.
        </p>

        <form action="/search" method="get" className="mx-auto mt-7 flex max-w-md gap-2">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              placeholder="Поиск товара или артикула..."
              aria-label="Поиск по каталогу"
              className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-[#006FAE] focus:outline-none"
            />
          </div>
          <button type="submit" className="btn-secondary shrink-0 px-4 py-2.5 text-sm">
            Найти
          </button>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary text-sm">
            На главную
          </Link>
          <Link href="/produktsiya" className="btn-outline text-sm">
            Каталог (17 категорий)
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/kontakty" className="btn-outline text-sm">
            Контакты
          </Link>
        </div>
      </div>
    </div>
  );
}
