import axios from 'axios';

// No user state belongs here. Each area owns its request and response hooks.
export function createClient() {
  return axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    timeout: 20000,
    headers: { Accept: 'application/json' },
  });
}
