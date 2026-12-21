import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SearchClient } from '@/components/search/SearchClient';

export const metadata: Metadata = {
  title: 'Поиск по каталогу и сайту',
  description: 'Поиск конвейерных лент, приводных ремней, цепей, мотор-барабанов, отраслей и технических статей ООО «Русконбельт».',
};

export default function SearchPage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-page max-w-4xl">
        <Breadcrumbs items={[{ label: 'Поиск' }]} />
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Поиск по каталогу
        </h1>
        <Suspense
          fallback={
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-sm text-slate-600">
              Загрузка поиска...
            </div>
          }
        >
          <SearchClient />
        </Suspense>
      </div>
    </div>
  );
}
