import { useCompany, useSite } from '@website/SiteContext';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import SevaMural from './heritage/SevaMural';
import Brand from './brand/Brand';
import { MotionToggle, useMotion } from '../motion/Motion';

const base = {
  Company: [
    ['/about', 'About us'],
    ['/team', 'Our team'],
    ['/careers', 'Careers'],
    ['/blog', 'Insights'],
    ['/contact', 'Contact'],
  ],
  Work: [
    ['/services', 'Services'],
    ['/projects', 'All projects'],

    ['/technology-security', 'GPS & data security'],
  ],
};
export default function Footer() {
  const { s, email, phone, address } = useCompany(),
    { projects } = useSite();
  const groups = {
    ...base,
    Work: [...base.Work, ...projects.slice(0, 4).map((p) => ['/projects/' + p.slug, p.title])],
  };

  const { enabled } = useMotion();
  return (
    <footer className="site-footer">
      <SevaMural />
      <div className="container">
        <div className="footer-call">
          <h2>
            {s.footer_heading || (
              <>
                Have a project <em>in mind?</em>
              </>
            )}
          </h2>
          <Link className="action accent" to="/request-quote">
            {s.nav_quote || 'Request a quote'} <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="footer-links">
          <div className="footer-about">
            <Brand dark />
            <p>
              {s.company_description ||
                s.company_tagline ||
                'Software for businesses, animal welfare and community service. Built in Odisha, India.'}
            </p>
            <MotionToggle label />
          </div>
          {Object.entries(groups).map(([title, links]) => (
            <div key={title} className="footer-group">
              <h3>{title}</h3>
              {links.map(([url, name]) => (
                <Link to={url} key={url}>
                  {s['nav_' + url.slice(1)] || name}
                </Link>
              ))}
            </div>
          ))}
          <div className="footer-group reach">
            <h3>Get in touch</h3>
            <a href={'mailto:' + email}>
              <Mail />
              {email}
            </a>
            <a href={'tel:' + phone.replace(/[^+0-9]/g, '')}>
              <Phone />
              {phone}
            </a>
            <address>
              <MapPin />
              <span>{address}</span>
            </address>
            {['LinkedIn', 'Facebook', 'Instagram', 'YouTube'].map((name) => {
              const url = s[name.toLowerCase() + '_url'];
              return /^https?:/.test(url) ? (
                <a key={name} target="_blank" rel="noreferrer" href={url}>
                  {name}
                  <ArrowUpRight />
                </a>
              ) : null;
            })}
          </div>
        </div>
        <div className="footer-end">
          <span>
            © {new Date().getFullYear()} {s.company_name || 'Mahaprabhu Tech Innovation Private Limited'}
          </span>
          <div>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-and-conditions">Terms</Link>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: enabled ? 'smooth' : 'instant' })}
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
