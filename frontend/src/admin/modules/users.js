export default {
  titleField: 'name',
  subtitleField: 'email',
  defaults: { role: 'viewer', is_active: true },
  fields: [
    ['name', 'Full name', 'text', true],
    ['email', 'Login email', 'email', true],
    ['role', 'Access role', 'select', true, ['super_admin', 'admin', 'editor', 'hr', 'sales', 'viewer']],
    ['password', 'Password', 'password'],
    ['is_active', 'Account active', 'checkbox'],
  ],
};
