import { lazy } from 'react';
import type { RouteObject } from 'react-router';
import Header from './components/Header';

const Home = lazy(() => import(/* webpackChunkName: "page-home" */ '@/pages/Home'));
const About = lazy(() => import(/* webpackChunkName: "page-about" */ '@/pages/About'));
const NotFound = lazy(() => import(/* webpackChunkName: "page-404" */ '@/pages/NotFound'));

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Header />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '*', element: <NotFound /> }
    ]
  }
];

/**
 * Paths of dynamic routes (e.g. /blog/:slug) to prerender.
 * Static paths in `routes` are found automatically.
 */
export const extraPrerenderPaths: string[] = [];

/** Path rendered to 404.html. Must match the catch-all route. */
export const NOT_FOUND_PATH = '/404';

function collectStaticPaths(list: RouteObject[], parent = ''): string[] {
  return list.flatMap((route) => {
    const joined = route.path?.startsWith('/')
      ? route.path
      : `${parent.replace(/\/$/, '')}/${route.path ?? ''}`;
    const path = joined.replace(/\/+$/, '') || '/';
    if (/[:*]/.test(path)) return [];
    const own = route.path !== undefined || route.index ? [path] : [];
    return [...own, ...collectStaticPaths(route.children ?? [], path)];
  });
}

export function getPrerenderPaths(): string[] {
  return [...new Set([...collectStaticPaths(routes), ...extraPrerenderPaths])];
}
