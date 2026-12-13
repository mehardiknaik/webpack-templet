import { lazy } from 'react';
import { generatePath, type RouteObject } from 'react-router';
import Header from './components/Header';
import { posts } from '@/data/blogs';
import withSuspense from './HOC/withSuspense';
import { PageLoading } from './components/TopLoader';

const Home = withSuspense(
  lazy(() => import(/* webpackChunkName: "page-home" */ '@/pages/Home')),
  <PageLoading />
);
const About = withSuspense(
  lazy(() => import(/* webpackChunkName: "page-about" */ '@/pages/About')),
  <PageLoading />
);
const Blogs = withSuspense(
  lazy(() => import(/* webpackChunkName: "page-Blogs" */ '@/pages/Blogs')),
  <PageLoading />
);
const Blog = withSuspense(
  lazy(() => import(/* webpackChunkName: "page-blog" */ '@/pages/Blog')),
  <PageLoading />
);
const NotFound = withSuspense(
  lazy(() => import(/* webpackChunkName: "page-404" */ '@/pages/NotFound')),
  <PageLoading />
);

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
      { path: '/', element: <Home /> },
      {
        path: '/about',
        element: <About />
      },

      { path: '/blogs', element: <Blogs /> },
      {
        path: '/blogs/:slug',
        element: <Blog />,
        // Prerender one page per post: /blogs/<slug>.html
        handle: { prerender: async () => posts.map((post) => ({ slug: post.slug })) }
      },
      { path: '*', element: <NotFound /> }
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
