const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export async function apiFetch(path, options, {allowBinary=false}={}) {
  const response = await fetch(base + path, options);
  if (!allowBinary && !(response.headers.get('content-type') || '').includes('application/json')) throw new Error('API unavailable. Please try again later.');
  return response;
}
