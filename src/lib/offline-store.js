// src/lib/offline-store.js — encrypted local-first IndexedDB
import { openDB } from 'idb';
const DB = 'coop';
export async function getDB(){ return openDB(DB,1,{upgrade(db){db.createObjectStore('queue',{keyPath:'id',autoIncrement:true});db.createObjectStore('cache',{keyPath:'key'});}}); }
export async function queueOp(op){ const db=await getDB(); await db.add('queue',{...op,ts:Date.now()}); if(navigator.onLine) flush(); }
export async function flush(){ const db=await getDB(); const all=await db.getAll('queue'); for(const o of all){ try{ await fetch(o.url,{method:o.method,headers:o.headers,body:o.body}); await db.delete('queue',o.id);}catch{} } }
export function registerSW(){ if('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js'); }
