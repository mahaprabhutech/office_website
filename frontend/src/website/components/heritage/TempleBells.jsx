import { useEffect, useRef, useState } from 'react';
import { useMotion, useOnScreen } from '../../motion/Motion';

// The same small canvas stays mounted across routes. No WebGL is needed
// to view a page, use the navigation or read the gallery.
export default function TempleBells() {
  const [area, visible] = useOnScreen();
  const { running } = useMotion();
  const [live, setLive] = useState(false);
  const [load, setLoad] = useState(false);
  const canvas = useRef(null);
  const model = useRef(null);
  useEffect(() => {
    if (running && visible && window.WebGL2RenderingContext && !navigator.connection?.saveData) {
      setLoad(true);
    }
  }, [running, visible]);
  useEffect(() => {
    if (!load) return;
    const el = canvas.current;
    let closed = false;
    const lost = () => setLive(false);
    const restored = () => setLive(Boolean(model.current));
    el.addEventListener('webglcontextlost', lost);
    el.addEventListener('webglcontextrestored', restored);
    import('./bells3d')
      .then(({ createBells }) => {
        if (closed) return;
        model.current = createBells(el);
        setLive(Boolean(model.current));
      })
      .catch(lost);
    return () => {
      closed = true;
      el.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('webglcontextrestored', restored);
      model.current?.dispose();
      model.current = null;
    };
  }, [load]);
  useEffect(() => {
    model.current?.play(live && visible && running);
  }, [live, visible, running]);
  return (
    <div className="temple-bells" aria-hidden="true" ref={area} data-active={visible && running}>
      {!live && (
        <svg viewBox="0 0 120 160" fill="#edaa43" stroke="#522107" strokeWidth="1">
          {[
            [34, 77, 0.76],
            [82, 121, 1],
          ].map(([x, y, size]) => (
            <g key={x} style={{ transformOrigin: x + 'px 0' }}>
              <path d={'M' + x + ' -3V' + y} fill="none" stroke="#c88c35" strokeWidth="3" />
              <path
                d={'M' + x + ' -3V' + y}
                fill="none"
                stroke="#ffe1a1"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              <g transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
                <circle cy="-17" r="4" fill="#b52412" />
                <circle cy="25" r="4" />
                <path d="M-22 20 Q-21 17 -16 13 C-10 7 -17 -14 0 -14 C17 -14 10 7 16 13 Q21 17 22 20 Q0 25 -22 20Z" />
                <path d="M-12 0 Q0 4 12 0 M-15 11 Q0 15 15 11 M-19 17 Q0 21 19 17" fill="none" />
                <path d="M-7 -8 L-9 9 M-13 14 L-15 17" stroke="#fff7ca" strokeWidth="3" />
              </g>
            </g>
          ))}
        </svg>
      )}
      <canvas ref={canvas} style={{ opacity: live ? 1 : 0 }} />
    </div>
  );
}
