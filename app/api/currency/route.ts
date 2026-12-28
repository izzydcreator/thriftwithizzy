import { NextRequest, NextResponse } from 'next/server';
import { COUNTRY_CURRENCY } from '@/lib/currency-config';
const RATE_URLS = [
 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/ngn.json',
 'https://latest.currency-api.pages.dev/v1/currencies/ngn.json',
];
async function loadNairaRates() {
 for (const url of RATE_URLS) {
  try {
   const response = await fetch(url, { next: { revalidate: 43200 } });
   if (!response.ok) continue;
   const payload = await response.json(); const rates = payload?.ngn;
   if (rates && typeof rates.usd === 'number' && rates.usd > 0) return { rates, date: typeof payload.date === 'string' ? payload.date : null };
  } catch { /* Try the documented CDN fallback. */ }
 }
 throw new Error('Exchange rates are temporarily unavailable');
}
export async function GET(request: NextRequest) {
 try {
  const countryCode = (request.headers.get('x-vercel-ip-country') || 'NG').toUpperCase();
  const detectedCurrency = COUNTRY_CURRENCY[countryCode] || 'NGN';
  const { rates, date } = await loadNairaRates();
  return NextResponse.json({ countryCode, detectedCurrency, rates, date }, { headers: { 'Cache-Control': 'private, no-store' } });
 } catch {
  return NextResponse.json({ error: 'Currency rates unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
 }
}
