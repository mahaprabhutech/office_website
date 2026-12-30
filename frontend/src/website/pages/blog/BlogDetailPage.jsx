import { useSite } from '@website/SiteContext';
import { useEffect } from 'react';
import PageHero from '@website/components/PageHero';
import { useRecord, media } from '@website/utils/useCollection';
import { Link, useParams } from 'react-router-dom';
import { fallbackPosts } from '@website/data/fallback';
import Loading from '@shared/components/Loading';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = useRecord(
    'posts',
    slug,
    fallbackPosts.find((item) => item.slug === slug),
  );
  const loading = post === undefined;
  const { setArticle } = useSite();
  useEffect(() => {
    setArticle(post);
    return () => setArticle(null);
  }, [post, setArticle]);
  if (loading) return <Loading />;
  if (!post)
    return (
      <PageHero
        eyebrow="Insights"
        title="Article not found."
        text="Browse the latest articles from our team."
        artwork="artist"
      >
        <Link className="button" to="/blog">
          All articles
        </Link>
      </PageHero>
    );

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        text={post.excerpt}
        artwork={slug.includes('social-impact') ? 'gaumitra' : 'artist'}
      />
      <section className="section">
        <article className="container article-content">
          {post.featured_image && (
            <img className="site-cover" src={media(post.featured_image)} alt="" />
          )}
          <div className="article-meta">
            Published{' '}
            {post.published_at
              ? new Date(post.published_at).toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })
              : 'recently'}
          </div>
          {String(post.content || post.excerpt)
            .split('\n')
            .filter(Boolean)
            .map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          {post.tags?.length > 0 && (
            <div className="tech-tags">
              {post.tags.map((v, i) => (
                <span key={i}>{v}</span>
              ))}
            </div>
          )}
          <Link className="text-link" to="/blog">
            ← Back to all articles
          </Link>
        </article>
      </section>
    </>
  );
}
