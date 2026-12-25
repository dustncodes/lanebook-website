import type { APIRoute } from 'astro';
import { link, type Language, type Page } from '../content/site';

const languages: Language[] = ['en', 'de'];
const pages: Page[] = ['', 'support', 'privacy', 'terms', 'imprint'];

export const GET: APIRoute = ({ site }) => {
  const urls = languages.flatMap(language =>
    pages.map(page => `  <url><loc>${new URL(link(language, page), site).href}</loc></url>`),
  );
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
    ].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
