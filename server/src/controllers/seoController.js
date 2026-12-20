import Artwork from '../models/Artwork.js';
import Collection from '../models/Collection.js';
import { env } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSitemapXml = asyncHandler(async (_req, res) => {
  const baseUrl = env.clientUrl.replace(/\/$/, '');
  const staticRoutes = [
    '/',
    '/about',
    '/statement',
    '/artworks',
    '/artworks/available',
    '/artworks/sold',
    '/collections',
    '/exhibitions',
    '/commissions',
    '/contact',
    '/privacy-policy',
    '/terms-of-use',
  ];

  const [artworks, collections] = await Promise.all([
    Artwork.find({ isPublished: true }).select('slug updatedAt').lean(),
    Collection.find({ isPublished: true }).select('slug updatedAt').lean(),
  ]);

  const urls = [
    ...staticRoutes.map((route) => ({
      loc: `${baseUrl}${route}`,
      lastmod: new Date().toISOString().split('T')[0],
    })),
    ...collections.map((c) => ({
      loc: `${baseUrl}/collections/${c.slug}`,
      lastmod: new Date(c.updatedAt || Date.now()).toISOString().split('T')[0],
    })),
    ...artworks.map((a) => ({
      loc: `${baseUrl}/artworks/${a.slug}`,
      lastmod: new Date(a.updatedAt || Date.now()).toISOString().split('T')[0],
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.send(xml);
});
