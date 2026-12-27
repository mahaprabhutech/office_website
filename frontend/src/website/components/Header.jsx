import { useSite } from '@website/SiteContext';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import Brand from './brand/Brand';

const primary = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/blog', 'Insights'],
];
const other = [
  ['/team', 'Our team'],
  ['/careers', 'Careers'],
  ['/technology-security', 'Technology & security'],
  ['/contact', 'Contact us'],
];

export default function Header() {
  const { settings: s, reach } = useSite();
  const [mobile, setMobile] = useState(false);
  const [more, setMore] = useState(false);
  const head = useRef(null),
    menu = useRef(null),
    extra = useRef(null);
  const { pathname } = useLocation();
  const close = () => {
    setMobile(false);
    setMore(false);
  };
  useEffect(() => {
    close();
    const outside = (e) => {
      if (!head.current?.contains(e.target)) close();
    };
    const desktop = window.matchMedia('(min-width:961px)');
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    desktop.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      desktop.removeEventListener('change', close);
    };
  }, [pathname]);
  function onKey(e) {
    if (e.key === 'Escape') {
      if (mobile) menu.current?.focus();
      else if (more) extra.current?.focus();
      close();
    }
  }
  const item = ([path, name]) => (
    <NavLink key={path} to={path} end={path === '/'} onClick={close}>
      {s['nav_' + (path.slice(1) || 'home')] || name}
    </NavLink>
  );
  return (
    <header
      className={pathname === '/' ? 'site-header night-header' : 'site-header'}
      ref={head}
      onKeyDown={onKey}
    >
      <div className="container masthead">
        <Brand dark={pathname === '/'} />
        <nav
          id="main-navigation"
          aria-label="Main"
          className={'main-nav' + (mobile ? ' main-nav--open' : '')}
        >
          {primary.map(item)}
          <div
            className="nav-extra"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setMore(false);
            }}
          >
            <button
              ref={extra}
              type="button"
              className={
                other.some(([url]) => url === pathname) ? 'more-trigger active' : 'more-trigger'
              }
              aria-expanded={more}
              aria-controls="extra-links"
              onClick={() => setMore(!more)}
            >
              {s.nav_more || 'More'} <ChevronDown size={15} />
            </button>
            <div className={'extra-links' + (more ? ' expanded' : '')} id="extra-links">
              {other.map(item)}
              {s.purpose_visibility !== 'hide' && (
                <Link to="/#our-purpose" onClick={close}>
                  Mission &amp; vision
                </Link>
              )}
              {reach?.enabled && (
                <Link to="/#our-reach" onClick={close}>
                  World map
                </Link>
              )}
              {s.work_visibility !== 'hide' && (
                <Link to="/#how-we-work" onClick={close}>
                  How we work
                </Link>
              )}
              {s.life_visibility !== 'hide' && (
                <Link to="/#life" onClick={close}>
                  Life at Mahaprabhu
                </Link>
              )}
              {s.faq_visibility !== 'hide' && (
                <Link to="/#questions" onClick={close}>
                  Common questions
                </Link>
              )}
            </div>
          </div>
          <Link className="mobile-quote" to="/request-quote" onClick={close}>
            {s.nav_quote || 'Request a quote'} <ArrowUpRight size={18} />
          </Link>
        </nav>
        <div className="nav-actions">
          <Link className="ink-link" to="/contact" onClick={close}>
            {s.nav_talk || 'Let’s talk'} <ArrowUpRight size={18} />
          </Link>
          <button
            ref={menu}
            type="button"
            className="menu-button"
            aria-label={mobile ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobile}
            aria-controls="main-navigation"
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
