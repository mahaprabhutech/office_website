import { media } from '@website/utils/useCollection';
import { Link } from 'react-router-dom';
import {
  CodeXml,
  Smartphone,
  PanelsTopLeft,
  Cloud,
  PenTool,
  Compass,
  ArrowUpRight,
  Layers,
} from 'lucide-react';

const icons = {
  'custom-software-development': CodeXml,
  'mobile-application-development': Smartphone,
  'website-portal-development': PanelsTopLeft,
  'cloud-server-solutions': Cloud,
  'ui-ux-design': PenTool,
  'technology-consulting': Compass,
};
export function ServiceIcon({ slug }) {
  const Icon = icons[slug] || Layers;
  return <Icon strokeWidth={1.65} aria-hidden="true" />;
}
export default function ServiceCard({ service }) {
  return (
    <Link className="expertise" to={'/services/' + service.slug}>
      <div>
        <ServiceIcon slug={service.slug} />
        <ArrowUpRight size={23} />
      </div>
      {service.image && <img className="site-cover" loading="lazy" src={media(service.image)} alt="" />}
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
    </Link>
  );
}
