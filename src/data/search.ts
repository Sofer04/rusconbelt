import { CATEGORIES } from './categories';
import { PRODUCTS } from './products';
import { INDUSTRIES } from './industries';
import { ARTICLES, NEWS_ITEMS } from './company';

export type SearchResultType = 'product' | 'category' | 'industry' | 'article' | 'news';

export interface SearchResult {
  id: string;
  type: SearchResultType;
  typeLabel: string;
  title: string;
  subtitle: string;
  href: string;
  meta?: string;
}

const MAX_QUERY_LENGTH = 120;
const MAX_TOKENS = 12;

export function searchCatalog(rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().slice(0, MAX_QUERY_LENGTH).toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean).slice(0, MAX_TOKENS);
  const matches = (haystack: string) => {
    const normalized = haystack.toLowerCase();
    return tokens.every((t) => normalized.includes(t));
  };

  const results: SearchResult[] = [];

  for (const p of PRODUCTS) {
    const specText = p.specs
      .flatMap((g) => g.items.map((i) => `${i.label} ${i.value}`))
      .join(' ');
    if (
      matches(`${p.title} ${p.sku} ${p.brand} ${p.shortDescription} ${p.description} ${p.applications.join(' ')} ${specText}`)
    ) {
      results.push({
        id: `product-${p.id}`,
        type: 'product',
        typeLabel: 'Товар',
        title: p.title,
        subtitle: p.shortDescription,
        href: `/tovar/${p.slug}`,
        meta: `${p.sku} · ${p.brand}`,
      });
    }
  }

  for (const c of CATEGORIES) {
    const subText = c.subcategories.map((s) => `${s.title} ${s.description}`).join(' ');
    if (matches(`${c.title} ${c.shortTitle} ${c.shortDescription} ${c.description} ${subText}`)) {
      results.push({
        id: `category-${c.id}`,
        type: 'category',
        typeLabel: 'Категория',
        title: c.title,
        subtitle: c.shortDescription,
        href: `/produktsiya/${c.slug}`,
        meta: `Раздел ${c.number}`,
      });
    }
  }

  for (const ind of INDUSTRIES) {
    if (matches(`${ind.title} ${ind.shortDescription} ${ind.description} ${ind.requirements.join(' ')}`)) {
      results.push({
        id: `industry-${ind.slug}`,
        type: 'industry',
        typeLabel: 'Отрасль',
        title: ind.title,
        subtitle: ind.shortDescription,
        href: `/promyshlennost/${ind.slug}`,
      });
    }
  }

  for (const art of ARTICLES) {
    const body = art.sections.map((s) => `${s.heading} ${s.text}`).join(' ');
    if (matches(`${art.title} ${art.summary} ${body}`)) {
      results.push({
        id: `article-${art.slug}`,
        type: 'article',
        typeLabel: 'Статья',
        title: art.title,
        subtitle: art.summary,
        href: `/stati/${art.slug}`,
        meta: art.displayDate,
      });
    }
  }

  for (const n of NEWS_ITEMS) {
    if (matches(`${n.title} ${n.summary} ${n.paragraphs.join(' ')} ${n.tag}`)) {
      results.push({
        id: `news-${n.slug}`,
        type: 'news',
        typeLabel: 'Новость',
        title: n.title,
        subtitle: n.summary,
        href: `/novosti/${n.slug}`,
        meta: n.displayDate,
      });
    }
  }

  return results;
}
