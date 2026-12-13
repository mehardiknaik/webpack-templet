import { Link } from 'react-router';
import style from '@/pages/Page.module.scss';
import Seo from '@/seo/Seo';

const NotFound = () => (
  <main className={style.page}>
    <Seo
      title="Page not found"
      description="The page you are looking for does not exist."
      noindex
    />
    <h1>404</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to="/">Go home</Link>
  </main>
);

export default NotFound;
