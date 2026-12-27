import { Link } from 'react-router-dom';
import { ServiceIcon } from '@website/components/ServiceCard';
import { useMotion } from '@website/motion/Motion';

export default function ServiceRibbon({ services }) {
  const { enabled } = useMotion();
  if (!services.length) return null;
  const items = enabled
    ? Array.from({ length: Math.max(1, Math.ceil(8 / services.length)) }, () => services).flat()
    : services;
  return (
    <nav className="service-ribbon" aria-label="Explore services">
      <div className="ribbon-track">
        {(enabled ? [0, 1] : [0]).map((copy) => (
          <div key={copy} className="ribbon-set" aria-hidden={copy === 1 || undefined}>
            {items.map((service, i) => (
              <Link
                to={'/services/' + service.slug}
                key={i}
                aria-hidden={i >= services.length || undefined}
                tabIndex={copy || i >= services.length ? -1 : 0}
              >
                <ServiceIcon slug={service.slug} />
                {service.title}
                <span className="ribbon-spark" aria-hidden="true">
                  ✦
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}
