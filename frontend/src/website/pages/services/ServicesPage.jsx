import { useCollection, media } from '@website/utils/useCollection';

import { fallbackServices } from '@website/data/fallback';
import PageHero from '@website/components/PageHero';
import ServiceCard from '@website/components/ServiceCard';

export default function ServicesPage() {
  const rows = useCollection('services', fallbackServices);
  const items = rows || [];
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="What we can build together."
        text="Choose a service for your existing product, or work with us from the first sketch through launch and support."
      />
      <section className="section">
        <div className="container card-grid card-grid--three">
          {!items.length && <p>{rows ? 'No services published yet.' : 'Loading…'}</p>}
          {items.map((item) => (
            <ServiceCard key={item.id} service={item} />
          ))}
        </div>
      </section>
    </>
  );
}
