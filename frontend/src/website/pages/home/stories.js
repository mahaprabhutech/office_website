// Keep custom admin copy. The previous starter values use the updated editorial layout.
const oldTitle = 'Technology that creates meaningful progress.';
const oldSubtitle =
  'We develop secure websites, mobile applications and digital platforms for businesses, institutions and social-impact initiatives.';
export const stories = [
  {
    art: 'puri-jagannath',
    caption: 'Shree Jagannath Temple, Puri',
    label: 'Made in Odisha, India',
    line: 'Technology',
    lead: 'rooted in ',
    accent: 'seva.',
    body: 'At Mahaprabhu Tech, we build software for farmers, animal rescue teams and growing businesses.',
    action: 'Explore our work',
    to: '/projects',
    other: 'Our emblem',
    secondary: '/#our-emblem',
  },
  {
    art: 'gaumitra',
    label: 'GauMitra  /  Animal rescue',
    line: 'A faster path',
    lead: 'to ',
    accent: 'rescue.',
    body: 'GauMitra connects a GPS report from a witness with rescue teams, veterinarians and local shelters.',
    action: 'Discover GauMitra',
    to: '/projects/gaumitra',
    other: 'All projects',
    secondary: '/projects',
  },
  {
    art: 'jeev-sathi',
    label: 'Jeev Sathi  /  Dairy and animal health',
    line: 'Everyday',
    lead: 'animal ',
    accent: 'care.',
    body: 'Jeev Sathi brings health records, veterinary support and daily milk tracking together for farmers.',
    action: 'Explore Jeev Sathi',
    to: '/projects/jeev-sathi',
    other: 'All projects',
    secondary: '/projects',
  },
];

export const slideInterval = 13500;

export function customIntro(settings = {}) {
  const clean = (value, original) => {
    const text = typeof value === 'string' ? value.trim() : '';
    return text === original ? '' : text;
  };
  return {
    title: clean(settings.hero_title, oldTitle),
    subtitle: clean(settings.hero_subtitle, oldSubtitle),
  };
}

// The second banner follows the paintings. Keep its captions separate from the
// editable company introduction above, even when an admin uploads hero images.
export const paintedStories = [
  {
    art: 'mahaprabhu',
    label: 'Jagannath and Gau Mata',
    line: 'Odisha in',
    lead: '',
    accent: 'Pattachitra.',
    body: 'Beneath Lord Jagannath, a cow shelters her calf. This scene of care inspires our work with farmers and animal rescue teams.',
    action: 'Our story',
    to: '/about',
    other: 'Meet our team',
    secondary: '/team',
  },
  {
    art: 'gaumitra',
    label: 'GauMitra / Pattachitra',
    line: 'A calf in',
    lead: 'safe ',
    accent: 'hands.',
    body: 'A mother cow watches as a veterinarian tends to her calf. GauMitra helps rescuers find injured animals and bring them care.',
    action: 'Discover GauMitra',
    to: '/projects/gaumitra',
    other: 'Our story',
    secondary: '/about',
  },
  {
    art: 'jeev-sathi',
    label: 'Jeev Sathi / Pattachitra',
    line: 'A farmer’s',
    lead: 'daily ',
    accent: 'round.',
    body: 'In the paddy fields of Odisha, a farmer checks her phone beside her cow. Jeev Sathi keeps milk records and health reminders close at hand.',
    action: 'Explore Jeev Sathi',
    to: '/projects/jeev-sathi',
    other: 'Our story',
    secondary: '/about',
  },
];
