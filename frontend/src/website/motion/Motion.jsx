import { createContext, useCallback, useContext, useEffect, useState, useRef } from 'react';
import { useGallery } from '../components/heritage/Paintings';
import { Pause, Play } from 'lucide-react';

const MotionContext = createContext(null);
const query = '(prefers-reduced-motion: reduce)';
const storageKey = 'mahaprabhu_website_motion';
export const useMotion = () => useContext(MotionContext);

export function MotionProvider({ children }) {
  const { viewing } = useGallery();
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia(query).matches);
  const [preference, setPreference] = useState(() => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const apply = () => {
      setSystemReduced(mq.matches);
      setPreference(null);
    };
    const watch = () => setVisible(!document.hidden);
    mq.addEventListener('change', apply);
    document.addEventListener('visibilitychange', watch);
    return () => {
      mq.removeEventListener('change', apply);
      document.removeEventListener('visibilitychange', watch);
    };
  }, []);
  const enabled = preference === 'on' || (preference !== 'off' && !systemReduced);
  const toggle = useCallback(() => {
    const next = enabled ? 'off' : 'on';
    setPreference(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      /* Use this tab's preference only. */
    }
  }, [enabled]);
  return (
    <MotionContext.Provider value={{ enabled, running: enabled && visible && !viewing, toggle }}>
      <div className="public-site" data-motion={enabled && visible ? 'on' : 'off'}>
        {children}
      </div>
    </MotionContext.Provider>
  );
}

export function MotionToggle({ label = false }) {
  const { enabled, toggle } = useMotion();
  const text = enabled ? 'Pause animations' : 'Play animations';
  return (
    <button type="button" className="motion-toggle" title={text} aria-label={text} onClick={toggle}>
      {enabled ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
      {label && <span>{text}</span>}
    </button>
  );
}

export function useOnScreen(margin = '0px', threshold = 0) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setShown(entry.isIntersecting && entry.intersectionRatio >= threshold),
      {
        rootMargin: margin,
        threshold,
      },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [margin, threshold]);
  return [ref, shown];
}
