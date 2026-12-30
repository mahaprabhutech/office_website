import { useCollection, media } from '@website/utils/useCollection';
import { Link } from 'react-router-dom';

import { fallbackPosts } from '@website/data/fallback';
import { Painting } from '@website/components/heritage/Paintings';
import PageHero from '@website/components/PageHero';

export default function BlogPage() {
  const rows = useCollection('posts', fallbackPosts);
  const posts = rows || [];
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes from our team."
        text="Explore company news and practical advice on planning, building and launching software."
      />
      <section className="section section--soft">
        <div className="container blog-grid">
          {!posts.length && <p>{rows ? 'No posts published yet.' : 'Loading…'}</p>}
          {posts.map((post, index) => (
            <article className="blog-card" key={post.id}>
              {post.featured_image ? (
                <img
                  className="site-cover"
                  src={media(post.featured_image)}
                  alt=""
                  loading="lazy"
                />
              ) : (
                <Painting
                  name={['team', 'gaumitra', 'boita', 'studio'][index % 4]}
                  className="article-painting"
                  decorative
                />
              )}
              <span>{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <small>
                {post.published_at ? new Date(post.published_at).toLocaleDateString('en-IN') : ''}
              </small>
              <Link className="text-link" to={`/blog/${post.slug}`}>
                Read article →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
