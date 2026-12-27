import { useMotion } from './Motion';

// Keep the pointer target fixed while the inner surface tilts.
export default function Tilt({ children, className = '', degrees = 4 }) {
  const { running } = useMotion();
  function move(e) {
    if (!running || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    const style = e.currentTarget.style;
    style.setProperty('--turn-x', -y * degrees * 2 + 'deg');
    style.setProperty('--turn-y', x * degrees * 2 + 'deg');
  }
  function reset(e) {
    e.currentTarget.style.removeProperty('--turn-x');
    e.currentTarget.style.removeProperty('--turn-y');
  }
  return (
    <div
      className={'tilt-stage ' + className}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div className="tilt-surface">{children}</div>
    </div>
  );
}
