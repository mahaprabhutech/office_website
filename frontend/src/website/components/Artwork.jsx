const captions = {
  'puri-jagannath': 'Lord Jagannath’s eyes above the lamp-lit Shree Jagannath Temple in Puri, Odisha.',
  odisha: 'A farmer and cow walk through Odisha rice fields toward a temple at sunrise.',
  gaumitra: 'A veterinary worker tends to a calf beside a rural road.',
  'jeev-sathi': 'A dairy farmer checks her phone beside a cow in the fields.',
  studio: 'A software team works together in an illustrated Odisha design studio.',
};

export default function Artwork({ name, hero = false, priority = false, decorative = false }) {
  const size = { studio: [1610, 977], 'puri-jagannath': [1942, 809], odisha: [1962, 802] };
  const [width, height] = size[name] || [1962, 801];
  return (
    <img
      className="scene-art"
      width={width}
      height={height}
      src={'/art/' + name + '.webp'}
      srcSet={'/art/' + name + '-small.webp 1100w, /art/' + name + '.webp ' + width + 'w'}
      sizes={hero ? '(max-width: 760px) 174vw, 100vw' : '(max-width: 760px) 100vw, 65vw'}
      loading={hero || priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : hero ? 'low' : 'auto'}
      alt={decorative ? '' : captions[name]}
    />
  );
}
