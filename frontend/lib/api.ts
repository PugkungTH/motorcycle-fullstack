// frontend/lib/api.ts
// Minimal fetch-based wrapper that mimics axios .get returning { data }

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function get(path: string) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    // ensure fresh data during development
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Request failed ${res.status}: ${text}`);
  }

  const data = await res.json();
  return { data };
}

export const api = { get };

export default api;
