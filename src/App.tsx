import { lazy, version } from 'react';
import style from '@/App.module.scss';
import webpackLogo from '@/assets/webpack.png';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import withSuspense from '@/HOC/withSuspense';

const Counter = withSuspense(
  lazy(() => import(/* webpackChunkName: "counter" */ './components/Counter')),
  <div className={style.loader}>Loading Counter....</div>
);

const build = [
  ['App Name', `${window?.__env?.NAME} ${process.env.APP_NAME}`],
  ['App Version', __VERSION__],
  ['React Version', version],
  ['Built At', __BUILD_DATE__],
  ['Mode', __DEV__ ? 'Development' : 'Production'],
  ['Node Env', process.env.NODE_ENV ?? '-'],
  ['Public Path', __webpack_public_path__]
];

const App = () => {
  return (
    <div className={style.container}>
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
      <div className={style.logoContainer}>
        <img loading="lazy" src="./react.svg" alt="React Logo" className={style.react} />
        <img loading="lazy" src={webpackLogo} alt="Webpack Logo" className={style.webpack} />
      </div>
      <ErrorBoundary>
        <Counter />
      </ErrorBoundary>
    </div>
  );
};

export default App;
