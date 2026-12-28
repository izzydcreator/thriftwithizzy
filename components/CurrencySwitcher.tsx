'use client';
import { CURRENCY_OPTIONS } from '@/lib/currency-config';
import { useCurrency } from '@/lib/currency';
export default function CurrencySwitcher({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
 const { currency, setCurrency, rates, ready, ratesDate } = useCurrency();
 return <div className={'currency-control currency-control--' + tone} title="Approximate local-currency display using daily exchange rates. Demo checkout only.">
  <span className="currency-control-label">DISPLAY IN</span>
  <select aria-label="Display currency" disabled={!ready} value={currency} onChange={(event) => setCurrency(event.target.value as typeof currency)}>
   {CURRENCY_OPTIONS.map((item) => { const available = item.code === 'NGN' || Number.isFinite(rates[item.code.toLowerCase()]); return <option key={item.code} value={item.code} disabled={ready && !available}>{item.code} · {item.symbol}</option>; })}
  </select>
  <span className="currency-control-note">{ready && ratesDate ? 'Rates ' + ratesDate : 'Local currency'}</span>
 </div>;
}
