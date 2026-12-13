import { Link, useParams } from 'react-router';
import style from '@/pages/Page.module.scss';
import Seo from '@/seo/Seo';
import NotFound from '@/pages/NotFound';
import { getPost } from '@/data/blogs';

const Blog = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  return (
    <div className={style.page}>
      <Seo
        title={post.title}
        description={post.description}
        type="article"
        keywords={['blog', ...post.title.toLowerCase().split(' ')]}
        article={{ publishedTime: post.date, author: post.author, section: 'Blog' }}
      />
      <article>
        <h1>{post.title}</h1>
        <p>
          <time dateTime={post.date}>{post.date}</time> · {post.author}
        </p>
        {post.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </article>
      <Link to="/blogs">← All blogs</Link>
    </div>
  );
};

export default Blog;
