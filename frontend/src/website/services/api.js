import { createClient } from '@shared/api/createClient';

const api = createClient();
// A static SPA host may send its index page for a missing /api route.
// Use the site's existing offline content and never treat HTML as form success.
api.interceptors.response.use((response) => {
  if (typeof response.data === 'string' && /^\s*(?:<!doctype html|<html\b)/i.test(response.data)) {
    throw new Error('The website API returned an HTML page instead of JSON.');
  }
  return response;
});
export default api;
