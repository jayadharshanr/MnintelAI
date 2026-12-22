import app, { ensureInitialized } from '../backend/server.js';

export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const rewrittenPath = url.searchParams.get('__path');
  if (rewrittenPath !== null) {
    url.searchParams.delete('__path');
    const qs = url.searchParams.toString();
    const cleanPath = rewrittenPath.replace(/^\/+/, '');
    req.url = `/api${cleanPath ? `/${cleanPath}` : ''}${qs ? `?${qs}` : ''}`;
  }
  await ensureInitialized();
  return app(req, res);
}
