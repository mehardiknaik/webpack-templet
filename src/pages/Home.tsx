import { lazy, useSyncExternalStore, version } from 'react';
import style from '@/pages/Home.module.scss';
import webpackLogo from '@/assets/webpack.png';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import withSuspense from '@/HOC/withSuspense';
import Seo from '@/seo/Seo';

const Counter = withSuspense(
  lazy(() => import(/* webpackChunkName: "counter" */ '@/components/Counter')),
  <div className={style.loader}>Loading Counter....</div>
);

const noopSubscribe = () => () => {};

/** window.__env comes from runtime config.js, so it is read only in the browser. */
const useRuntimeName = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => window.__env?.NAME,
    () => undefined
  );

const Home = () => {
  const runtimeName = useRuntimeName();
  return (
    <div className={style.container}>
      <Seo
        description="React 19 + TypeScript + Webpack 5 starter with static prerendering, React Router and SEO."
        keywords={['react', 'webpack', 'typescript', 'ssg', 'seo']}
      />
      <h1>
        React <u>{process.env.APP_NAME}</u>
      </h1>
      <div>
        App Name: <code>{runtimeName}</code>
      </div>
      <div>
        Node Env: <code>{process.env.NODE_ENV}</code>
      </div>
      <div>
        App Version: <code>{__VERSION__}</code> | React Version: <code>{version}</code>
      </div>
      <div>
        Build Created At: <code>{__BUILD_DATE__}</code>
      </div>
      <div>
        Is Dev: <code>{__DEV__ ? 'True' : 'False'}</code>
      </div>
      <div>
        Is Prod: <code>{__PROD__ ? 'True' : 'False'}</code>
      </div>
      <div>
        Public Path: <code>{__webpack_public_path__}</code>
      </div>
      <div className={style.logoContainer}>
        <img
          loading="lazy"
          src={`${__webpack_public_path__}react.svg`}
          alt="React Logo"
          className={style.react}
        />
        <img loading="lazy" src={webpackLogo} alt="Webpack Logo" className={style.webpack} />
      </div>
      <ErrorBoundary>
        <Counter />
      </ErrorBoundary>
    </div>
  );
};

export default Home;
