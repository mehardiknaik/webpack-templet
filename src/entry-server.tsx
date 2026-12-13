/**
 * Node entry used only at build time by scripts/prerender.ts.
 * Renders one route to static HTML and returns its SEO data.
 */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from '@/App';
import {
  buildHeadTags,
  headTagsToHtml,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  resolveSeo,
  ResolvedSeo
} from '@/seo/head';
import { createSeoCollector, SeoProvider } from '@/seo/Seo';
import { BASENAME, absoluteUrl, site } from '@/seo/site';
import { getPrerenderPaths, NOT_FOUND_PATH } from '@/routes';
import '@/index.scss';

export interface RenderResult {
  html: string;
  head: string;
  seo: ResolvedSeo;
}

export async function render(path: string): Promise<RenderResult> {
  const { collector, get } = createSeoCollector();
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <SeoProvider value={collector}>
        <StaticRouter location={`${BASENAME}${path}`} basename={BASENAME}>
          <App />
        </StaticRouter>
      </SeoProvider>
    </StrictMode>
  );

  let html = '';
  for await (const chunk of prelude) html += chunk.toString();

  const seo = resolveSeo(get() ?? {}, path);
  return { html, head: headTagsToHtml(buildHeadTags(seo)), seo };
}

export { getPrerenderPaths, NOT_FOUND_PATH, site, absoluteUrl, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT };
