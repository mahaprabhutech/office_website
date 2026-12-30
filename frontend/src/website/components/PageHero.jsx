import { useSite } from '@website/SiteContext';
import { useLocation } from 'react-router-dom';
import { PaintingFrame } from './heritage/Paintings';
import LotusHalo from './brand/LotusHalo';

const subjects = {
  about: 'ratha-yatra',
  services: 'studio',
  projects: 'jeev-sathi',
  team: 'team',
  careers: 'boita',
  'technology-security': 'gaumitra',
  contact: 'parrots',
  'request-quote': 'studio',
  blog: 'artist',
  'privacy-policy': 'parrots',
  'terms-and-conditions': 'boita',
};

export default function PageHero({ eyebrow, title, text, artwork, children }) {
  const { pathname } = useLocation();
  const { settings } = useSite();
  const section = pathname.split('/')[1].toLowerCase();
  // Individual articles and services have their own titles, separate from the listing.
  const custom = artwork ? {} : settings;
  return (
    <section className="page-hero patta-intro">
      <div className="container patta-grid">
        <div className="intro-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{custom[section + '_title'] || title}</h1>
          <p>{custom[section + '_intro'] || text}</p>
          {children}
        </div>
        <div className="painting-mount">
          <LotusHalo />
          <PaintingFrame name={artwork || subjects[section] || 'parrots'} />
        </div>
      </div>
    </section>
  );
}
