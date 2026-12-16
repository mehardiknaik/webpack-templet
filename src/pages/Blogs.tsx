import { Link } from 'react-router';
import style from '@/pages/Page.module.scss';
import Seo from '@/seo/Seo';
import { posts } from '@/data/blogs';

const Blogs = () => (
  <div className={style.page}>
    <Seo
      title="Blogs"
      description="Articles about building prerendered React sites with SEO and social images."
      keywords={['blog', 'react', 'static site generation', 'seo']}
    />
    <h1>Blogs</h1>
    <ul className={style.list}>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to={`/blogs/${post.slug}`}>
            <h2>{post.title}</h2>
          </Link>
          <time dateTime={post.date}>{post.date}</time>
          <p>{post.description}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Blogs;
