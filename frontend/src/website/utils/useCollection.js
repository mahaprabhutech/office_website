import { useState, useEffect } from 'react';
import api from '@website/services/api';
export function useCollection(endpoint, fallback = []) {
  const [rows, set] = useState(null);
  useEffect(() => {
    let ctl;
    async function fetchRows() {
      ctl?.abort();
      const controller = (ctl = new AbortController());
      const items = [];
      let page = 1;
      try {
        while (true) {
          const { data } = await api.get('/public/' + endpoint, {
            params: { page },
            signal: controller.signal,
          });
          items.push(...(Array.isArray(data) ? data : data.data));
          if (!data.last_page || page >= data.last_page) break;
          page++;
        }
        if (!controller.signal.aborted) set(items);
      } catch (e) {
        if (!controller.signal.aborted) set((previous) => previous ?? (e.response ? [] : fallback));
      }
    }
    fetchRows();
    window.addEventListener('focus', fetchRows);
    return () => {
      ctl.abort();
      window.removeEventListener('focus', fetchRows);
    };
  }, [endpoint]);
  return rows;
}
export function useRecord(endpoint, slug, fallback) {
  const [record, set] = useState();
  useEffect(() => {
    const ctl = new AbortController();
    set(undefined);
    api
      .get('/public/' + endpoint + '/' + slug, { signal: ctl.signal })
      .then(({ data }) => set(data))
      .catch((e) => {
        if (!ctl.signal.aborted) set(e.response ? null : fallback || null);
      });
    return () => ctl.abort();
  }, [endpoint, slug]);
  return record;
}
export const media = (path) =>
  !path ? '' : /^(https?:\/\/|\/)/i.test(path) ? path : '/storage/' + path.replace(/^storage\//, '');
export const coverFor = (item) =>
  item.cover_image && !['/images/gau-mitra.png', '/images/jeev-sathi.png'].includes(item.cover_image)
    ? media(item.cover_image)
    : '';
