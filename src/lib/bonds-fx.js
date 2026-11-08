// src/lib/bonds-fx.js — regulated partner adapters, disclosed flat fees
export const FEES = { bonds: 0.001, fx: 0.0005 }; // disclosed flat
export async function buyBond(symbol, qty){ /* partner API call */ return {symbol,qty,fee:qty*FEES.bonds}; }
export async function convertFx(from,to,amount){ /* partner API call */ return {from,to,amount,fee:amount*FEES.fx}; }
