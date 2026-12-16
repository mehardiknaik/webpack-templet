import { Link } from 'react-router';
import style from '@/pages/Page.module.scss';
import Seo from '@/seo/Seo';
import { use } from 'react';
import { browser } from 'react-dom';

const NotFound = () => {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you are looking for does not exist."
        noindex
      />
      <Page />
    </>
  );
};

// render at client
const Page = () => {
  use(browser());
  return (
    <div className={style.page}>
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go home</Link>
    </div>
  );
};

export default NotFound;
