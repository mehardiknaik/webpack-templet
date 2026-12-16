import { useSyncExternalStore, version } from 'react';
import { Link } from 'react-router';
import style from '@/pages/Page.module.scss';
import Seo from '@/seo/Seo';

const noopSubscribe = () => () => {};

/** window.__env comes from runtime config.js, so it is read only in the browser. */
const useRuntimeName = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => window.__env?.NAME,
    () => undefined
  );

const STEPS = [
  {
    title: 'Two builds',
    text: 'Webpack builds the browser app into dist/ and a Node copy of the same app into .ssr/.'
  },
  {
    title: 'Prerender',
    text: 'scripts/prerender.ts renders every route with react-dom/static and writes one HTML file per page.'
  },
  {
    title: 'SEO & images',
    text: 'Each page gets its <Seo /> tags in the <head>, a generated share image, and an entry in sitemap.xml.'
  },
  {
    title: 'Hydrate',
    text: 'In the browser React hydrates the HTML, then React Router handles navigation without reloads.'
  }
];

const STACK = [
  'React 19',
  'TypeScript',
  'Webpack 5',
  'React Router',
  'Babel + core-js',
  'Sass / CSS Modules',
  'resvg (social images)',
  'ESLint + Prettier',
  'Husky + lint-staged',
  'GitHub Actions'
];

const SCRIPTS = [
  ['npm start', 'Dev server on localhost:3000 with hot reload'],
  ['npm run build', 'Production build + prerender into dist/'],
  ['npm run prerender', 'Re-run only the prerender step'],
  ['npm run preview', 'Serve dist/ locally'],
  ['npm run lint', 'Run ESLint']
];

const About = () => {
  const runtimeName = useRuntimeName();
  const build = [
    ['App Name', runtimeName ?? '-'],
    ['App Version', __VERSION__],
    ['React Version', version],
    ['Built At', __BUILD_DATE__],
    ['Mode', __DEV__ ? 'Development' : 'Production'],
    ['Node Env', process.env.NODE_ENV ?? '-'],
    ['Public Path', __webpack_public_path__]
  ];

  return (
    <div className={style.page}>
      <Seo
        title="About"
        description="What this template is, how it prerenders every route to static HTML, and the tools it is built with."
        keywords={['about', 'static site generation', 'react router', 'webpack', 'seo']}
      />

      <h1>About</h1>
      <p>
        <strong>Webpack Templet</strong> is a starter for building fast, SEO-friendly websites with
        React. It ships plain static files, so it can be hosted anywhere: GitHub Pages, Netlify,
        Vercel, Cloudflare Pages or any web server.
      </p>

      <section className={style.section}>
        <h2>How It Works</h2>
        <ol className={style.steps}>
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={style.section}>
        <h2>SEO on Every Page</h2>
        <ul className={style.bullets}>
          <li>Title, description, keywords and robots tags</li>
          <li>Canonical URL</li>
          <li>Open Graph and Twitter card tags</li>
          <li>JSON-LD structured data (WebPage, Article, WebSite)</li>
          <li>Generated 1200×630 social image</li>
          <li>sitemap.xml and robots.txt</li>
        </ul>
      </section>

      <section className={style.section}>
        <h2>Tech Stack</h2>
        <ul className={style.tags}>
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={style.section}>
        <h2>Build Info</h2>
        <dl className={style.info}>
          {build.map(([label, value]) => (
            <div key={label} className={style.infoRow}>
              <dt>{label}</dt>
              <dd>
                <code>{value}</code>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={style.section}>
        <h2>Scripts</h2>
        <dl className={style.info}>
          {SCRIPTS.map(([cmd, text]) => (
            <div key={cmd} className={style.infoRow}>
              <dt>
                <code>{cmd}</code>
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={style.section}>
        <h2>Add a Page</h2>
        <p>
          Create a component in <code>src/pages/</code>, add it to <code>src/routes.tsx</code> and
          call <code>&lt;Seo /&gt;</code> in it. Dynamic routes list their URLs in{' '}
          <code>handle.prerender</code>.
        </p>
      </section>

      <div className={style.actions}>
        <Link to="/">Back home</Link>
        <Link to="/blogs">Read the blog</Link>
      </div>
    </div>
  );
};

export default About;
