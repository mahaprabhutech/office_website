// Flame centres in the full 3:2 Mahaprabhu painting.
const paintedLamps = [
  [20.9, 85.6],
  [42, 89],
  [69.5, 84.6],
  [87.1, 82.8],
];
// The original panoramic temple illustration has its own flame positions.
const puriLamps = [
  [93.8, 75.1],
  [88.1, 82.4],
  [90.4, 91.1],
  [83.4, 86.8],
  [74, 77.9],
  [54.2, 67.6],
];
const sparks = (painted) =>
  Array.from({ length: painted ? 20 : 34 }, (_, i) => ({
    left: (painted ? 14 + ((i * 19.67) % 82) : 35 + ((i * 19.67) % 65)) + '%',
    top: (painted ? 78 + ((i * 13.71) % 18) : 66 + ((i * 13.71) % 34)) + '%',
    '--size': 1.7 + (i % 4) * 0.7 + 'px',
    '--wind': (i % 2 ? -1 : 1) * (12 + ((3 * i) % 28)) + 'px',
    '--lift': -(painted ? 55 + ((37 * i) % 135) : 80 + ((37 * i) % 250)) + 'px',
    animationDelay: -(i * 1.91) + 's',
    animationDuration: 5.8 + ((i * 1.3) % 5) + 's',
  }));
const paintedSparks = sparks(true);
const puriSparks = sparks(false);
export default function TempleLights({ painted }) {
  const lamps = painted ? paintedLamps : puriLamps;
  const embers = painted ? paintedSparks : puriSparks;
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
