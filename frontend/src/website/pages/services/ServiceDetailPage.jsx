import { useSite } from '@website/SiteContext';
import { useEffect } from 'react';
import { useRecord, media, coverFor } from '@website/utils/useCollection';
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
  if (!item) return <div className="empty-state">Service not found.</div>;

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <span className="eyebrow">Technology service</span>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
          <Link className="button" to="/request-quote">
            Request this service
          </Link>
        </div>
      </section>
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
