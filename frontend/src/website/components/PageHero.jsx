import { useSite } from '@website/SiteContext';
import { useLocation } from 'react-router-dom';
import Artwork from './Artwork';

const illustrations = {
  '/about': 'odisha',
  '/services': 'studio',
  '/projects': 'jeev-sathi',
  '/team': 'studio',
  '/careers': 'studio',
  '/technology-security': 'gaumitra',
  '/contact': 'odisha',
  '/request-quote': 'studio',
  '/blog': 'studio',
};
export default function PageHero({ eyebrow, title, text }) {
  const { pathname } = useLocation();
  const { settings } = useSite();
  const section = pathname.split('/')[1];
  title = settings[section + '_title'] || title;
  text = settings[section + '_intro'] || text;
  const story = illustrations[pathname.replace(/\/$/, '')];
  return (
    <section className={'page-hero' + (story ? ' illustrated' : '')}>
      <div className="container">
        <div className="intro-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
      </div>
      {story && (
        <div className="intro-art">
          <Artwork name={story} priority decorative />
        </div>
      )}
    </section>
  );
}
