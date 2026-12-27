import { origin, project, place, fromPoint, countText } from './geometry';
import './atlas.css';
const [ox, oy] = project(origin);
export default function Atlas({ points = [], selected = -1, onSelect, onPick, zoom = 1 }) {
  const focus = points[selected] || origin;
  const [a, b] = project(focus);
  const limit = (v) => Math.max(100 - 100 * zoom, Math.min(0, 50 - v * zoom));
  const offsetX = limit(a),
    offsetY = limit(b);
  const pin = (item, i) => {
    const [x, y] = project(item);
    const home = i === -1;
    // Zoomed-out-of-frame pins remain reachable via the location list.
    const px = x * zoom + offsetX,
      py = y * zoom + offsetY;
    if (px < 0 || py < 0 || px > 100 || py > 100) return null;
    const label =
      (home ? 'Company base in ' : '') + place(item) + (item.users ? ' · ' + countText(item.users) : '');
    const props = {
      className: 'atlas-pin' + (home ? ' atlas-base' : '') + (i === selected ? ' marked' : ''),
      style: { left: x + '%', top: y + '%' },
      title: label,
    };
    if (onPick) return <span key={i} {...props} />;
    return (
      <button
        key={i}
        type="button"
        {...props}
        aria-label={label}
        aria-pressed={i === selected}
        onClick={() => onSelect(i)}
      />
    );
  };
  return (
    <div className={'atlas' + (onPick ? ' selectable' : '')} role="group" aria-label="World map">
      <div
        className="atlas-field"
        style={{
          width: zoom * 100 + '%',
          height: zoom * 100 + '%',
          left: offsetX + '%',
          top: offsetY + '%',
        }}
        onClick={
          onPick
            ? (e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onPick(
                  fromPoint((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height),
                );
              }
            : undefined
        }
      >
        <img loading="lazy" draggable="false" src="/art/world-land.svg" alt="" />
        <svg className="atlas-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {points.map((item, i) => {
            if (i !== selected && points.length > 18) return null;
            const [x, y] = project(item);
            const middle = Math.max(3, Math.min(y, oy) - Math.abs(ox - x) * 0.32);
            return (
              <path
                key={i}
                vectorEffect="non-scaling-stroke"
                className={i === selected ? 'current' : ''}
                d={'M' + ox + ',' + oy + ' Q' + (ox + x) / 2 + ',' + middle + ' ' + x + ',' + y}
              />
            );
          })}
        </svg>
        {pin(origin, -1)}
        {points.map(pin)}
        {!onPick && (
          <span
            className={'atlas-tag' + (a > 66 ? ' flip' : '') + (b < 18 ? ' below' : '')}
            style={{ left: a + '%', top: b + '%' }}
          >
            {selected < 0 ? 'Odisha, India' : focus.region || focus.country_name}
          </span>
        )}
      </div>
    </div>
  );
}
