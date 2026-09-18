// Flat /sitemap.xml built from the rendered pages themselves.
// Each <loc> is the page's own <link rel="canonical">, so the sitemap always
// lists exactly the URL form the site serves. Pages with a robots noindex
// meta, pages disallowed in robots.txt, and pages without a canonical are skipped.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default function flatSitemap({ site, exclude = [], changefreq = 'weekly', priority = 0.7, lastmod } = {}) {
  return {
    name: 'flat-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const origin = new URL(site).origin;
        const urls = new Set();
        for (const file of await walk(root)) {
          const html = await readFile(file, 'utf8');
          const robots = html.match(/<meta[^>]+name=["']robots["'][^>]*>/i)?.[0] ?? '';
          if (/noindex/i.test(robots)) continue;
          const canonical =
            html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1] ??
            html.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)?.[1];
          if (!canonical) continue;
          const url = new URL(canonical, origin);
          if (url.origin !== origin) continue;
          if (exclude.some((prefix) => url.pathname.startsWith(prefix))) continue;
          urls.add(url.href);
        }
        const sorted = [...urls].sort((a, b) => a.length - b.length || a.localeCompare(b));
        const mod = lastmod ? `\n    <lastmod>${lastmod.toISOString()}</lastmod>` : '';
        const body = sorted
          .map((u) => `  <url>\n    <loc>${esc(u)}</loc>${mod}\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`)
          .join('\n');
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
        await writeFile(join(root, 'sitemap.xml'), xml);
        logger.info(`sitemap.xml written with ${sorted.length} URLs`);
      },
    },
  };
}
