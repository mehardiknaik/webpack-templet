import { Link } from 'react-router';
import style from '@/pages/Page.module.scss';
import Seo from '@/seo/Seo';

const About = () => (
  <main className={style.page}>
    <Seo
      title="About"
      description="How this template prerenders every route to static HTML with per-page meta tags and social images."
      keywords={['about', 'static site generation', 'react router']}
    />
    <h1>About</h1>
    <p>
      Every route is prerendered to static HTML at build time, with its own title, description,
      canonical URL, Open Graph and Twitter tags, JSON-LD and a generated social image.
    </p>
    <p>
      Add a page in <code>src/routes.tsx</code> and call <code>&lt;Seo /&gt;</code> in it.
    </p>
    <Link to="/">Back home</Link>
  </main>
);

export default About;
