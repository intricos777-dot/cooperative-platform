// src/lib/paper-trading.js — simulated trading, no real funds
let cash = 10000; const positions = {};
export function paperBuy(sym, qty, price){ const cost=qty*price; if(cost>cash) throw new Error('insufficient'); cash-=cost; positions[sym]=(positions[sym]||0)+qty; return {cash,positions:{...positions}}; }
export function paperSell(sym, qty, price){ if((positions[sym]||0)<qty) throw new Error('insufficient'); positions[sym]-=qty; cash+=qty*price; return {cash,positions:{...positions}}; }
export function paperState(){ return {cash,positions:{...positions}}; }
