import { ComponentType } from 'react';
import { generatePath, type RouteObject } from 'react-router';
import Header from './components/Header';
import { posts } from '@/data/blogs';
import { start, done } from './components/TopLoader';

type PageModule<P> = Promise<{ default: ComponentType<P> }>;
/** Load a page module, showing the top loader while its chunk downloads. */
async function loadPage<P>(load: () => PageModule<P>): Promise<ComponentType<P>> {
  start();
  try {
    return (await load()).default;
  } finally {
    done();
  }
}

/** Route `lazy` for a page without props. */
const page =
  (load: () => PageModule<object>): RouteObject['lazy'] =>
  async () => ({ Component: await loadPage(load) });

const Home = page(() => import(/* webpackChunkName: "page-home" */ '@/pages/Home'));
const About = page(() => import(/* webpackChunkName: "page-about" */ '@/pages/About'));
const Blogs = page(() => import(/* webpackChunkName: "page-Blogs" */ '@/pages/Blogs'));
const Blog = page(() => import(/* webpackChunkName: "page-blog" */ '@/pages/Blog'));
const NotFound = page(() => import(/* webpackChunkName: "page-404" */ '@/pages/NotFound'));

type Params = Record<string, string>;

/**
 * Optional `handle` of a route.
 * `prerender` lists the URLs of a dynamic route (e.g. /blog/:slug) to prerender:
 * params objects (`{ slug: 'hello' }`) or full paths (`'/blog/hello'`). It may be async.
 *
 * @example
 * { path: '/blog/:slug', element: <Post />, handle: { prerender: () => [{ slug: 'hello' }] } }
 */
export interface RouteHandle {
  prerender?: () => Array<Params | string> | Promise<Array<Params | string>>;
}

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Header />,
    children: [
      { path: '/', lazy: Home },
      {
        path: '/about',
        lazy: About
      },
      {
        path: '/blogs',
        children: [
          { index: true, lazy: Blogs },
          {
            path: ':slug',
            lazy: Blog,
            handle: { prerender: async () => posts.map((post) => ({ slug: post.slug })) }
          }
        ]
      },
      { path: '*', lazy: NotFound }
    ]
  }
];

/** More paths to prerender, e.g. ones not tied to a single route. */
export const extraPrerenderPaths: string[] = [];

/** Path rendered to 404.html. Must match the catch-all route. */
export const NOT_FOUND_PATH = '/404';

export interface PrerenderPaths {
  paths: string[];
  /** Dynamic route patterns that list no paths to prerender. */
  skipped: string[];
}

async function collectPaths(
  list: RouteObject[],
  parent: string,
  out: PrerenderPaths
): Promise<void> {
  for (const route of list) {
    const joined = route.path?.startsWith('/')
      ? route.path
      : `${parent.replace(/\/$/, '')}/${route.path ?? ''}`;
    const pattern = joined.replace(/\/+$/, '') || '/';
    const isOwnPath = route.path !== undefined || route.index;

    if (isOwnPath && !pattern.includes('*')) {
      if (!pattern.includes(':')) {
        out.paths.push(pattern);
      } else {
        const prerender = (route.handle as RouteHandle | undefined)?.prerender;
        if (prerender) {
          for (const entry of await prerender()) {
            out.paths.push(typeof entry === 'string' ? entry : generatePath(pattern, entry));
          }
        } else {
          out.skipped.push(pattern);
        }
      }
    }
    if (route.children) await collectPaths(route.children, pattern, out);
  }
}

/** Every URL to prerender: static routes, dynamic routes' handle.prerender, extraPrerenderPaths. */
export async function getPrerenderPaths(): Promise<PrerenderPaths> {
  const out: PrerenderPaths = { paths: [], skipped: [] };
  await collectPaths(routes, '', out);
  out.paths = [...new Set([...out.paths, ...extraPrerenderPaths])];
  return out;
}
