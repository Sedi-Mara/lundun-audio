import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const CONTENT_TABLE = process.env.SUPABASE_CONTENT_TABLE || 'site_content';
const CONTENT_ID = process.env.SUPABASE_CONTENT_ID || 'main';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

const supabase = SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
  : null;

// Constant-time bearer-token check so writes can't be forged or timing-probed.
const isAuthorized = (req) => {
  if (!ADMIN_TOKEN) return false;
  const header = req.headers['authorization'] || '';
  const presented = header.startsWith('Bearer ') ? header.slice(7) : '';
  const a = Buffer.from(presented);
  const b = Buffer.from(ADMIN_TOKEN);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
};

const sendJson = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.end(JSON.stringify(payload));
};

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, { ok: true });
  }

  if (!supabase) {
    return sendJson(res, 500, {
      error: 'Supabase backend is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your environment.'
    });
  }

  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from(CONTENT_TABLE)
      .select('content')
      .eq('id', CONTENT_ID)
      .single();

    if (error) {
      return sendJson(res, 500, { error: error.message });
    }

    if (!data) {
      return sendJson(res, 404, { error: 'No content found.' });
    }

    return sendJson(res, 200, { content: data.content });
  }

  if (req.method === 'POST') {
    if (!isAuthorized(req)) {
      return sendJson(res, 401, { error: 'Unauthorized.' });
    }

    const { content } = req.body || {};
    if (!content) {
      return sendJson(res, 400, { error: 'Missing content payload.' });
    }

    const { error } = await supabase
      .from(CONTENT_TABLE)
      .upsert({ id: CONTENT_ID, content }, { onConflict: 'id' });

    if (error) {
      return sendJson(res, 500, { error: error.message });
    }

    return sendJson(res, 200, { success: true });
  }

  return sendJson(res, 405, { error: 'Method not allowed.' });
}
