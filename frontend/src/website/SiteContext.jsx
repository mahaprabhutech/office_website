import { createContext, useContext, useEffect, useState } from 'react';
import api from './services/api';
import { fallbackServices, fallbackPosts } from './data/fallback';
import { mergePortfolio } from './utils/portfolio';
const Site = createContext(null);
const empty = {
  reach: { enabled: true, locations: [] },
  settings: {},
  projects: [],
  services: [],
  posts: [],
  testimonials: [],
};
export function SiteProvider({ children }) {
  const [data, set] = useState({ ...empty, reach: null });
  const [article, setArticle] = useState(null);
  useEffect(() => {
    let ctl;
    const refresh = () => {
      ctl?.abort();
      ctl = new AbortController();
      api
        .get('/public/home', { signal: ctl.signal })
        .then(({ data }) =>
          set({
            ...empty,
            ...data,
            projects: mergePortfolio(data.projects),
            settings: data.settings || {},
          }),
        )
        .catch((e) => {
          if (e.code !== 'ERR_CANCELED' && !e.response)
            set((old) =>
              old.reach === null
                ? {
                    ...empty,
                    projects: mergePortfolio(),
                    services: fallbackServices,
                    posts: fallbackPosts,
                  }
                : old,
            );
        });
    };
    refresh();
    window.addEventListener('focus', refresh);
    return () => {
      ctl.abort();
      window.removeEventListener('focus', refresh);
    };
  }, []);
  useEffect(() => {
    const { settings: s } = data,
      meta = document.querySelector('meta[name="description"]'),
      prev = [document.title, meta?.content];
    if (article?.seo_title || s.seo_title) document.title = article?.seo_title || s.seo_title;
    if (meta && (article?.seo_description || s.seo_description))
      meta.content = article?.seo_description || s.seo_description;
    return () => {
      document.title = prev[0];
      if (meta) meta.content = prev[1];
    };
  }, [data, article]);
  return <Site.Provider value={{ ...data, setArticle }}>{children}</Site.Provider>;
}
export const useSite = () => useContext(Site);
export function useCompany() {
  const { settings: s } = useSite();
  return {
    s,
    phone: s.company_phone || '+91 77357 76060',
    email: s.company_email || 'info@mahaprabhutech.com',
    address: s.company_location || 'Baulanga, Kujanga Block, Jagatsinghpur, Odisha 754141',
  };
}
