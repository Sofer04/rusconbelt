import type { MetadataRoute } from 'next';
import { SITE_INFO } from '@/data/branches';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (process.env.PRIVATE_SITE === 'true') {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  const base = SITE_INFO.siteUrl.replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
