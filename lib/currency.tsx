'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CURRENCY_OPTIONS, CurrencyCode, isCurrencyCode } from './currency-config';
type CurrencyContextValue = { currency: CurrencyCode; setCurrency: (currency: CurrencyCode) => void; rates: Record<string, number>; ratesDate: string | null; ready: boolean; formatAmount: (amountInNaira: number) => string };
const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const PREFERENCE_KEY = 'thriftwithizzy-display-currency';
export function CurrencyProvider({ children }: { children: React.ReactNode }) {
 const [currency, setCurrencyState] = useState<CurrencyCode>('NGN');
 const [rates, setRates] = useState<Record<string, number>>({ ngn: 1 });
 const [ratesDate, setRatesDate] = useState<string | null>(null);
 const [ready, setReady] = useState(false);
 const setCurrency = useCallback((next: CurrencyCode) => { if (!isCurrencyCode(next)) return; setCurrencyState(next); try { window.localStorage.setItem(PREFERENCE_KEY, next); } catch { /* Storage may be unavailable. */ } }, []);
 useEffect(() => {
  let cancelled = false; let saved: string | null = null;
  try { saved = window.localStorage.getItem(PREFERENCE_KEY); } catch { /* Use automatic detection. */ }
  fetch('/api/currency', { headers: { Accept: 'application/json' } }).then(async (response) => { if (!response.ok) throw new Error('Currency service unavailable'); return response.json(); })
   .then((data: { rates?: Record<string, number>; date?: string; detectedCurrency?: string }) => {
    if (cancelled) return;
    const nextRates: Record<string, number> = {};
    for (const [code, rawValue] of Object.entries(data.rates ?? {})) { const value = Number(rawValue); if (Number.isFinite(value) && value > 0) nextRates[code.toLowerCase()] = value; }
    nextRates.ngn = 1; if (Object.keys(nextRates).length > 1) setRates(nextRates); setRatesDate(data.date ?? null);
    const preferred = saved && isCurrencyCode(saved) && Number.isFinite(nextRates[saved.toLowerCase()]) ? saved : (data.detectedCurrency && isCurrencyCode(data.detectedCurrency) && Number.isFinite(nextRates[data.detectedCurrency.toLowerCase()]) ? data.detectedCurrency : 'NGN');
    setCurrencyState(preferred); setReady(true);
   }).catch(() => { if (cancelled) return; setCurrencyState('NGN'); setRates({ ngn: 1 }); setReady(true); });
  return () => { cancelled = true; };
 }, []);
 const formatAmount = useCallback((amountInNaira: number) => {
  const meta = CURRENCY_OPTIONS.find((item) => item.code === currency); const rate = rates[currency.toLowerCase()] ?? 1;
  const amount = currency === 'NGN' ? amountInNaira : amountInNaira * rate;
  const fractionDigits = ['NGN','JPY','XOF','XAF','UGX','TZS'].includes(currency) ? 0 : 2;
  return new Intl.NumberFormat(meta?.locale ?? 'en-NG', { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: fractionDigits }).format(Number.isFinite(amount) ? amount : amountInNaira);
 }, [currency, rates]);
 const value = useMemo(() => ({ currency, setCurrency, rates, ratesDate, ready, formatAmount }), [currency, setCurrency, rates, ratesDate, ready, formatAmount]);
 return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
export function useCurrency() { const context = useContext(CurrencyContext); if (!context) throw new Error('useCurrency must be used inside CurrencyProvider'); return context; }
