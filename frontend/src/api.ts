// Central API base. In development Vite proxies `/api` to the backend
// (see vite.config.ts), so no hardcoded host/port is needed and the app
// works from any device on the network.
export const API_BASE = '/api';

export function authHeaders(token: string | null): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}
