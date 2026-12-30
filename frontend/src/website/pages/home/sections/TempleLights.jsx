// Flame centres in the full 3:2 Mahaprabhu painting.
const lamps = [
  [20.9, 85.6],
  [42, 89],
  [69.5, 84.6],
  [87.1, 82.8],
];
const embers = Array.from({ length: 20 }, (_, i) => ({
  left: 14 + ((i * 19.67) % 82) + '%',
  top: 78 + ((i * 13.71) % 18) + '%',
  '--size': 1.7 + (i % 4) * 0.7 + 'px',
  '--wind': (i % 2 ? -1 : 1) * (12 + ((3 * i) % 28)) + 'px',
  '--lift': -(55 + ((37 * i) % 135)) + 'px',
  animationDelay: -(i * 1.91) + 's',
  animationDuration: 5.8 + ((i * 1.3) % 5) + 's',
}));
export default function TempleLights() {
  return (
    <div aria-hidden="true" className="temple-lights">
      {lamps.map(([x, y], i) => (
        <i
          key={x}
          className="lamp-glow"
          style={{ left: x + '%', top: y + '%', animationDelay: -0.19 * i + 's' }}
        />
      ))}
      {embers.map((style, i) => (
        <i key={i} className="ember" style={style} />
      ))}
    </div>
  );
}
