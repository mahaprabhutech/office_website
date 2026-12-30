import { SiteProvider } from '../SiteContext';
import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { GalleryProvider } from '../components/heritage/Paintings';
import TempleBells from '../components/heritage/TempleBells';
import Header from '@website/components/Header';
import Footer from '@website/components/Footer';
import { MotionProvider } from '@website/motion/Motion';

export default function PublicLayout() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
    else {
      const target = document.getElementById(hash.slice(1));
      if (hash === '#our-emblem' || hash === '#pattachitra') target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    }
  }, [pathname, hash, key]);
  useEffect(() => {
    const nodes = document.querySelectorAll('.public-site [data-reveal]');
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (items) =>
        items.forEach((item) => {
          if (item.isIntersecting) {
            item.target.classList.add('in-view');
            observer.unobserve(item.target);
          }
        }),
      { rootMargin: '0px 0px 50px 0px' },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <SiteProvider>
      <GalleryProvider>
        <MotionProvider>
          <a className="skip-nav" href="#main-content">
            Skip to content
          </a>
          <Header />
          <main id="main-content" tabIndex="-1">
            {pathname !== '/' && <TempleBells />}
            <Outlet />
          </main>
          <Footer />
        </MotionProvider>
      </GalleryProvider>
    </SiteProvider>
  );
}
