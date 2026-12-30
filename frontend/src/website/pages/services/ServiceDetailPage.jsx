import { useSite } from '@website/SiteContext';
import { useEffect } from 'react';
import PageHero from '@website/components/PageHero';
import { useRecord, media } from '@website/utils/useCollection';
import { Link, useParams } from 'react-router-dom';
import { fallbackServices } from '@website/data/fallback';
import Loading from '@shared/components/Loading';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const item = useRecord(
    'services',
    slug,
    fallbackServices.find((item) => item.slug === slug),
  );
  const loading = item === undefined;
  const { setArticle } = useSite();
  useEffect(() => {
    setArticle(item);
    return () => setArticle(null);
  }, [item, setArticle]);
  if (loading) return <Loading />;
  if (!item)
    return (
      <PageHero
        eyebrow="Services"
        title="Service not found."
        text="Explore our current services."
        artwork="studio"
      >
        <Link className="button" to="/services">
          All services
        </Link>
      </PageHero>
    );

  return (
    <>
      <PageHero
        eyebrow="Technology service"
        title={item.title}
        text={item.summary}
        artwork={
          {
            'ui-ux-design': 'artist',
            'cloud-server-solutions': 'boita',
            'mobile-application-development': 'jeev-sathi',
            'technology-consulting': 'team',
          }[slug] || 'studio'
        }
      >
        <Link className="button" to="/request-quote">
          Request this service
        </Link>
      </PageHero>
      <section className="section">
        <div className="container detail-grid">
          <div>
            {item.image && <img className="site-cover" src={media(item.image)} alt="" />}
            <h2>Service overview</h2>
            <p>{item.description || item.summary}</p>
            <h2>What you receive</h2>
            <ul className="check-list">
              {(item.benefits || []).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <aside className="detail-aside">
            <h3>Development workflow</h3>
            {(
              item.process || [
                'Discovery',
                'Documentation',
                'Design',
                'Development',
                'Testing',
                'Deployment',
              ]
            ).map((x, i) => (
              <div key={x}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{x}</span>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
