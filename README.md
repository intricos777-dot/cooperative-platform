# Cooperative Trading Platform (Offline-First MVP)

Offline-operable, high-uptime, secure. Stack: Next.js PWA + Supabase (auth/DB) + Coinbase Advanced Trade (vaulted creds) + service worker + IndexedDB local-first sync.

## Run offline
- `npm run dev` (or `npm run build && npm start`)
- Service worker caches app shell; IndexedDB stores member data; sync queue flushes when online.
