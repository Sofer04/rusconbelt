import type { MetadataRoute } from 'next';
import { SITE_INFO } from '@/data/branches';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { INDUSTRIES } from '@/data/industries';
import { ARTICLES, NEWS_ITEMS } from '@/data/company';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_INFO.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/produktsiya',
    '/promyshlennost',
    '/proizvodstvo',
    '/montazh',
    '/o-kompanii',
    '/novosti',
    '/stati',
    '/partnery',
    '/vakansii',
    '/kontakty',
    '/search',
    '/cart',
    '/policy',
  ].map((path) => ({
    url: `${base}${path || '/'}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${base}/produktsiya/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const subcategoryRoutes = CATEGORIES.flatMap((c) =>
    c.subcategories.map((s) => ({
      url: `${base}/produktsiya/${c.slug}/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${base}/tovar/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: `${base}/promyshlennost/${i.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const newsRoutes = NEWS_ITEMS.map((n) => ({
    url: `${base}/novosti/${n.slug}`,
    lastModified: new Date(n.date),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  const articleRoutes = ARTICLES.map((a) => ({
    url: `${base}/stati/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...subcategoryRoutes,
    ...productRoutes,
    ...industryRoutes,
    ...newsRoutes,
    ...articleRoutes,
  ];
}
