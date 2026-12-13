import { lazy } from 'react';
import { Link } from 'react-router';
import style from '@/pages/Home.module.scss';
import webpackLogo from '@/assets/webpack.png';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import withSuspense from '@/HOC/withSuspense';
import Seo from '@/seo/Seo';

const Counter = withSuspense(
  lazy(() => import(/* webpackChunkName: "counter" */ '@/components/Counter')),
  <div className={style.loader}>Loading Counter....</div>
);

const Home = () => (
  <div className={style.container}>
    <Seo
      description="React 19 + TypeScript + Webpack 5 starter with static prerendering, React Router, SEO and generated social images."
      keywords={['react', 'webpack', 'typescript', 'ssg', 'seo', 'starter']}
    />
    <div className={style.logoContainer}>
      <img
        loading="lazy"
        src={`${__webpack_public_path__}react.svg`}
        alt="React Logo"
        className={style.react}
      />
      <img loading="lazy" src={webpackLogo} alt="Webpack Logo" className={style.webpack} />
    </div>
    <h1>
      React <u>{process.env.APP_NAME}</u> Templet
    </h1>
    <p className={style.tagline}>
      A React 19 + TypeScript starter that builds a fast, SEO-friendly static site with Webpack 5.
    </p>
    <div className={style.actions}>
      <Link to="/about" className={style.primary}>
        Learn more
      </Link>
      <Link to="/blogs" className={style.secondary}>
        Read the blog
      </Link>
    </div>
    <ErrorBoundary>
      <Counter />
    </ErrorBoundary>
  </div>
);

export default Home;
