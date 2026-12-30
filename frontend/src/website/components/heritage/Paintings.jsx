import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react';

const paintings = {
  'gau-seva': {
    title: 'Gau seva in Odisha',
    alt: 'Devotees offer a lamp and feed garlanded cows and calves beside Balabhadra, Subhadra and Lord Jagannath.',
    size: [2172, 724, 1080],
  },
  mahaprabhu: {
    title: 'Mahaprabhu and Gau Mata',
    alt: 'Lord Jagannath above the temple at Puri, a white cow and her calf among lotuses and lamps.',
    size: [1536, 1024, 840],
  },
  'ratha-yatra': {
    title: 'Ratha Yatra',
    alt: 'A crowd gathers around the three festival chariots at Puri.',
  },
  studio: {
    title: 'Designing in Odisha',
    alt: 'Two designers share a laptop beside a carved Konark wheel.',
  },
  gaumitra: {
    title: 'GauMitra',
    alt: 'A veterinarian examines a calf under a banyan tree as its mother watches.',
  },
  'jeev-sathi': {
    title: 'Jeev Sathi',
    alt: 'A dairy farmer uses her phone beside a white cow in the paddy fields.',
  },
  artist: {
    title: 'The Pattachitra artist',
    alt: 'An artist paints an intricate lotus scroll using bowls of coloured pigment.',
  },
  boita: {
    title: 'The voyage of a boita',
    alt: 'A traditional Odia sailing boat passes a palm-lined coast at sunset.',
  },
  parrots: {
    title: 'Above the temple gardens',
    alt: 'Two green parrots perch on flowering branches above a temple in Odisha.',
  },
  team: {
    title: 'Working together',
    alt: 'Three colleagues gather around a tablet on a village veranda.',
  },
};
const names = Object.keys(paintings);
const Gallery = createContext(null);
export const useGallery = () => useContext(Gallery);

export function Painting({ name, className, priority, decorative, full, sizes = '100vw' }) {
  const { alt, size = [768, 512] } = paintings[name];
  const [width, height, small] = size;
  const path = '/art/pattachitra/' + name;
  return (
    <img
      src={path + '.webp'}
      srcSet={
        small && !full
          ? path + '-small.webp ' + small + 'w, ' + path + '.webp ' + width + 'w'
          : undefined
      }
      sizes={small && !full ? sizes : undefined}
      alt={decorative ? '' : alt}
      width={width}
      height={height}
      className={className}
      loading={priority || full ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

// The native modal manages focus, Escape and background interaction.
export function GalleryProvider({ children }) {
  const [name, display] = useState(null);
  const [zoom, setZoom] = useState(false);
  const { pathname } = useLocation();
  const dialog = useRef(null);
  const stage = useRef(null);
  const touch = useRef(null);
  const index = names.indexOf(name);
  function open(value) {
    setZoom(false);
    display(value);
  }
  const step = (by) => open(names[(index + by + names.length) % names.length]);
  useEffect(() => {
    dialog.current.close();
  }, [pathname]);
  useEffect(() => {
    if (name && !dialog.current.open) dialog.current.showModal();
  }, [name]);
  useLayoutEffect(() => {
    if (!stage.current) return;
    const el = stage.current;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [name, zoom]);
  return (
    <Gallery.Provider value={{ open, viewing: Boolean(name) }}>
      {children}
      <dialog
        className="painting-viewer"
        ref={dialog}
        aria-label="Odia Pattachitra gallery"
        onClose={() => open(null)}
        onKeyDown={(event) => {
          if (zoom) return;
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
      >
        {name && (
          <>
            <div className="viewer-tools">
              <strong>Odia Pattachitra</strong>
              <button
                type="button"
                onClick={() => setZoom(!zoom)}
                aria-label={zoom ? 'Fit artwork' : 'Enlarge artwork'}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
              <button
                type="button"
                onClick={() => dialog.current.close()}
                aria-label="Close gallery"
              >
                <X />
              </button>
            </div>
            <div
              className={'viewer-stage' + (zoom ? ' zoomed' : '')}
              ref={stage}
              tabIndex={zoom ? 0 : -1}
              onTouchStart={(e) => {
                touch.current = !zoom && e.touches.length === 1 ? e.touches[0] : null;
              }}
              onTouchCancel={() => {
                touch.current = null;
              }}
              onTouchEnd={(e) => {
                if (!touch.current || zoom) return;
                const dx = e.changedTouches[0].clientX - touch.current.clientX;
                const dy = e.changedTouches[0].clientY - touch.current.clientY;
                touch.current = null;
                if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
              }}
              onClick={(e) => {
                if (e.target === e.currentTarget) dialog.current.close();
              }}
            >
              <Painting name={name} full />
            </div>
            <div className="viewer-navigation">
              <button type="button" aria-label="Previous painting" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <span aria-live="polite">
                {paintings[name].title}
                <small>
                  {index + 1} / {names.length}
                </small>
              </span>
              <button type="button" aria-label="Next painting" onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </Gallery.Provider>
  );
}

export function PaintingFrame({ name, priority = true }) {
  const { open } = useGallery();
  return (
    <button
      type="button"
      className="painting-frame"
      aria-label={'View painting, ' + paintings[name].title}
      aria-haspopup="dialog"
      onClick={() => open(name)}
    >
      <Painting name={name} priority={priority} sizes="(max-width:760px) 90vw, 42vw" />
      <span aria-hidden="true">
        <Expand size={17} />
      </span>
    </button>
  );
}
