// src/app/api/coinbase/accounts/route.js
import { NextResponse } from 'next/server';
import { cb } from '../../../../lib/coinbase-server';
export async function GET(){ try{ const data = await cb.accounts(); return NextResponse.json(data);}catch(e){return NextResponse.json({error:e.message},{status:500});} }
