// src/lib/coinbase-server.js (server-only) — loads creds from vault, signs requests
import { execSync } from 'child_process';
import crypto from 'crypto';

function loadCreds() {
  const raw = execSync('secret-vault get coinbase_credentials', { encoding: 'utf8' }).trim().split('\n');
  return { key: raw[0], secret: raw[1] };
}

export async function cbRequest(method, path, body = '') {
  const { key, secret } = loadCreds();
  const ts = Math.floor(Date.now() / 1000).toString();
  const msg = ts + method.toUpperCase() + path + body;
  const sig = crypto.createHmac('sha256', secret).update(msg).digest('hex');
  const res = await fetch('https://api.coinbase.com' + path, {
    method,
    headers: {
      'CB-ACCESS-KEY': key,
      'CB-ACCESS-SIGN': sig,
      'CB-ACCESS-TIMESTAMP': ts,
      'Content-Type': 'application/json',
    },
    body: body || undefined,
  });
  return res.json();
}
export const cb = { accounts: () => cbRequest('GET', '/api/v3/brokerage/accounts') };
