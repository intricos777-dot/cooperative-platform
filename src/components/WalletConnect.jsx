// src/components/WalletConnect.jsx
'use client';
import { useEffect, useState } from 'react';
export default function WalletConnect(){
  const [addr,setAddr]=useState(null);
  async function connect(){
    if(!window.ethereum) return alert('Install Coinbase Wallet');
    const [a] = await window.ethereum.request({method:'eth_requestAccounts'});
    setAddr(a);
  }
  return <button onClick={connect}>{addr?addr.slice(0,6)+'…'+addr.slice(-4):'Connect Coinbase Wallet'}</button>;
}
