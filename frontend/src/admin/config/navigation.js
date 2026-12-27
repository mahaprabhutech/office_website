export const menu = [
  ['dashboard', 'Dashboard', 'all'],
  ['homepage', 'Homepage', 'settings'],
  ['reach', 'World map', 'settings'],
  ['services', 'Services', 'content'],
  ['projects', 'Projects', 'content'],
  ['team', 'Team', 'content'],
  ['jobs', 'Careers', 'hr'],
  ['blog', 'Blog & News', 'content'],
  ['testimonials', 'Testimonials', 'content'],
  ['enquiries', 'Enquiries', 'sales'],
  ['quotations', 'Quotations', 'sales'],
  ['job-applications', 'Applications', 'hr'],
  ['users', 'Users & Roles', 'settings'],
  ['settings', 'Settings', 'settings'],
];

export const roleModules = {
  super_admin: ['all', 'content', 'hr', 'sales', 'settings'],
  admin: ['all', 'content', 'hr', 'sales', 'settings'],
  editor: ['all', 'content'],
  hr: ['all', 'hr'],
  sales: ['all', 'sales'],
  viewer: ['all', 'content', 'hr', 'sales'],
};
