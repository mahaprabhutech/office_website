// Coordinates are percentages of the full, uncropped Puri illustration.
const lamps = [
  [93.8, 75.1],
  [88.1, 82.4],
  [90.4, 91.1],
  [83.4, 86.8],
  [74, 77.9],
  [54.2, 67.6],
];
const embers = Array.from({ length: 34 }, (_, i) => ({
  left: 35 + ((i * 19.67) % 65) + '%',
  top: 66 + ((i * 13.71) % 34) + '%',
  '--size': 1.7 + (i % 4) * 0.7 + 'px',
  '--wind': (i % 2 ? -1 : 1) * (12 + ((3 * i) % 28)) + 'px',
  '--lift': -(80 + ((37 * i) % 250)) + 'px',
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
