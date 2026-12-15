import app, { ensureInitialized } from '../backend/server.js';

export default async function handler(req, res) {
  await ensureInitialized();
  return app(req, res);
}
