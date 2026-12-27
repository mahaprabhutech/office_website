import {
  LayoutDashboard,
  House,
  Globe2,
  FolderKanban,
  UsersRound,
  Layers3,
  BriefcaseBusiness,
  Newspaper,
  MessageSquareQuote,
  Inbox,
  FileText,
  UserRoundCheck,
  ShieldCheck,
  Settings2,
} from 'lucide-react';

export const icons = {
  dashboard: LayoutDashboard,
  homepage: House,
  reach: Globe2,
  projects: FolderKanban,
  team: UsersRound,
  services: Layers3,
  jobs: BriefcaseBusiness,
  blog: Newspaper,
  testimonials: MessageSquareQuote,
  enquiries: Inbox,
  quotations: FileText,
  'job-applications': UserRoundCheck,
  users: ShieldCheck,
  settings: Settings2,
};
export const groups = [
  ['Overview', ['dashboard']],
  ['Website', ['homepage', 'reach', 'projects', 'team', 'services', 'blog', 'testimonials', 'jobs']],
  ['Inbox', ['enquiries', 'quotations', 'job-applications']],
  ['Administration', ['users', 'settings']],
];
export const nouns = {
  projects: 'project',
  team: 'team member',
  services: 'service',
  blog: 'article',
  jobs: 'job',
  testimonials: 'testimonial',
  users: 'user',
};
export const destinations = {
  team: '/team',
  projects: '/projects',
  services: '/services',
  blog: '/blog',
  jobs: '/careers',
  testimonials: '/#testimonials',
};
export const nice = (value) =>
  String(value || '')
    .replaceAll('_', ' ')
    .replace(/^./, (c) => c.toUpperCase());
export const initials = (name) =>
  String(name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((v) => v[0])
    .join('')
    .toUpperCase();
export const displayDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—';
export const message = (err) =>
  Object.values(err.response?.data?.errors || {})
    .flat()
    .join(' ') ||
  err.response?.data?.message ||
  'Could not reach the server. Please try again.';
export const blocked = (item) =>
  [item.slug, item.title].some((t) =>
    String(t || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .includes('fulawala'),
  );
export const media = (path) =>
  !path ? '' : /^(https?:\/\/|\/)/i.test(path) ? path : '/storage/' + path.replace(/^storage\//, '');
export const toLocal = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(+d) ? '' : new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
