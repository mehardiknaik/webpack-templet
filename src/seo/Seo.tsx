import { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router';
import { applyHeadTags, buildHeadTags, resolveSeo, SeoProps } from '@/seo/head';

/** Server-side collector: the prerenderer reads the last <Seo> rendered. */
export interface SeoCollector {
  collect: (props: SeoProps) => void;
}

export function createSeoCollector() {
  let current: SeoProps | null = null;
  const collector: SeoCollector = { collect: (props) => (current = props) };
  return { collector, get: () => current };
}

const SeoContext = createContext<SeoCollector | null>(null);

export const SeoProvider = SeoContext.Provider;

/**
 * Declare a page's SEO data. Prerendering writes it into the static HTML;
 * in the browser it updates <head> on every navigation.
 */
const Seo = (props: SeoProps) => {
  const collector = useContext(SeoContext);
  const { pathname } = useLocation();

  collector?.collect(props);

  const key = JSON.stringify(props);
  useEffect(() => {
    applyHeadTags(buildHeadTags(resolveSeo(props, pathname)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, pathname]);

  return null;
};

export default Seo;
