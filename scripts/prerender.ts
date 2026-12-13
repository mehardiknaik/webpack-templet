/**
 * Static site generation. Runs after `webpack --config webpack.config.prod.ts`.
 *
 * For every static route it renders the app to HTML with the Node bundle in .ssr/,
 * injects the page's SEO tags, writes dist/<route>.html, generates the page's
 * social image, then writes sitemap.xml and robots.txt.
 */
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import type * as ServerEntry from '../src/entry-server';
import { renderOgImage } from './ogImage';

const DIST = path.resolve(process.cwd(), 'dist');
const SERVER_ENTRY = path.resolve(process.cwd(), '.ssr/entry-server.js');
/** Untouched copy of dist/index.html, since prerendering overwrites that file. */
const TEMPLATE_COPY = path.resolve(process.cwd(), '.ssr/template.html');
const EMPTY_ROOT = '<div id="root"></div>';

/**
 * The HtmlWebpackPlugin output is the page template. Keep a copy on the first
 * run so `npm run prerender` can run again on the same build.
 * `npm run build` empties .ssr/, so each new build saves a new copy.
 */
function loadTemplate(): string {
  const built = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
  if (built.includes(EMPTY_ROOT)) {
    fs.writeFileSync(TEMPLATE_COPY, built);
    return built;
  }
  if (fs.existsSync(TEMPLATE_COPY)) return fs.readFileSync(TEMPLATE_COPY, 'utf-8');
  throw new Error(
    `dist/index.html is already prerendered and ${path.relative(process.cwd(), TEMPLATE_COPY)} is missing. Run \`npm run build\`.`
  );
}

/** '/' -> index.html, '/about' -> about.html, '/blog/post' -> blog/post.html */
function outputFile(routePath: string): string {
  if (routePath === '/') return 'index.html';
  return `${routePath.replace(/^\/+|\/+$/g, '')}.html`;
}

function injectPage(template: string, head: string, html: string): string {
  const withHead = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace('</head>', `${head}</head>`);
  if (!withHead.includes(EMPTY_ROOT)) {
    throw new Error(`Page template has no empty ${EMPTY_ROOT}`);
  }
  return withHead.replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`);
}

function writeFile(relative: string, content: string | Buffer) {
  const file = path.join(DIST, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

async function main() {
  const mod = await import(pathToFileURL(SERVER_ENTRY).href);
  const server: typeof ServerEntry = mod.default ?? mod;
  const { site, absoluteUrl, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT } = server;

  const template = loadTemplate();
  const buildDate = new Date().toISOString();
  const sitemap: string[] = [];
  const images = new Set<string>();

  const pages = server.getPrerenderPaths().map((p) => ({ path: p, file: outputFile(p) }));
  pages.push({ path: server.NOT_FOUND_PATH, file: '404.html' });

  for (const page of pages) {
    const { html, head, seo } = await server.render(page.path);
    writeFile(page.file, injectPage(template, head, html));

    if (seo.ogImageFile && !images.has(seo.ogImageFile)) {
      images.add(seo.ogImageFile);
      writeFile(
        seo.ogImageFile,
        renderOgImage({
          title: seo.pageTitle,
          description: seo.description,
          siteName: site.name,
          url: absoluteUrl('/'),
          themeColor: site.themeColor,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT
        })
      );
    }

    if (!seo.noindex && page.file !== '404.html') {
      sitemap.push(
        `  <url>\n    <loc>${seo.url}</loc>\n    <lastmod>${buildDate}</lastmod>\n  </url>`
      );
    }
    console.log(`  prerendered ${page.path.padEnd(24)} -> dist/${page.file}`);
  }

  writeFile(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.join('\n')}\n</urlset>\n`
  );

  // A robots.txt in public/ takes precedence.
  if (!fs.existsSync(path.join(DIST, 'robots.txt'))) {
    writeFile('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`);
  }

  console.log(
    `\n✓ ${pages.length} pages, ${images.size} social images, sitemap.xml, robots.txt in dist/`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
