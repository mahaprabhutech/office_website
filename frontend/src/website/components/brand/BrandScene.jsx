import { useRef, useState, useEffect } from 'react';
import LotusHalo from './LotusHalo';
import { Rotate3D } from 'lucide-react';
import { useMotion, useOnScreen } from '@website/motion/Motion';

export default function BrandScene({ focus }) {
  const [area, visible] = useOnScreen('0px', 0.2);
  const canvas = useRef(null);
  const model = useRef(null);
  const [ready, setReady] = useState(false);
  const { running } = useMotion();
  const [load, setLoad] = useState(false);
  useEffect(() => {
    if (visible && running && window.WebGL2RenderingContext) setLoad(true);
  }, [visible, running]);
  useEffect(() => {
    if (!load) return;
    let disposed = false;
    const element = canvas.current;
    const lost = () => {
      model.current?.play(false);
      setReady(false);
    };
    const restored = () => setReady(Boolean(model.current));
    element.addEventListener('webglcontextlost', lost);
    element.addEventListener('webglcontextrestored', restored);
    import('./emblem3d')
      .then(({ createEmblem }) => {
        if (disposed || !canvas.current) return;
        model.current = createEmblem(canvas.current);
        setReady(Boolean(model.current));
      })
      .catch(() => setReady(false));
    return () => {
      disposed = true;
      element.removeEventListener('webglcontextlost', lost);
      element.removeEventListener('webglcontextrestored', restored);
      model.current?.dispose();
      model.current = null;
    };
  }, [load]);
  useEffect(() => {
    model.current?.play(ready && running && visible);
  }, [visible, running, ready]);
  useEffect(() => {
    if (ready) model.current?.highlight(focus);
  }, [focus, ready]);
  function track(e) {
    if (!running || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    model.current?.aim(
      (e.clientX - box.left) / box.width - 0.5,
      (e.clientY - box.top) / box.height - 0.5,
    );
  }
  const live = ready && running;
  return (
    <div
      className="emblem-stage"
      ref={area}
      onPointerMove={track}
      onPointerLeave={() => model.current?.aim(0, 0)}
    >
      <LotusHalo />
      <img
        src="/art/brand-symbol.webp"
        className={'emblem-fallback' + (live ? ' hidden-mark' : '')}
        alt="Mahaprabhu Tech emblem with a red ring, a white circle and a black centre"
        loading="lazy"
      />
      {!live && focus !== null && (
        <span aria-hidden="true" className={'static-highlight part-' + focus} />
      )}
      <canvas ref={canvas} aria-hidden="true" style={{ opacity: live ? 1 : 0 }} />
      {live && (
        <button className="spin-trigger" onClick={() => model.current?.spin()} type="button">
          <Rotate3D size={17} />
          Spin logo
        </button>
      )}
    </div>
  );
}
