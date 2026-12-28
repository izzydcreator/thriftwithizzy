'use client';
import { FormEvent, Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, LockKeyhole, ShieldCheck } from 'lucide-react';
import { formatPrice, frontAsset } from '@/lib/catalog';
import { useStore } from '@/lib/store';
import CurrencySwitcher from '@/components/CurrencySwitcher';
import { useCurrency } from '@/lib/currency';
type Customer = { name: string; email: string; address: string };
function CheckoutContent() {
  const { formatAmount } = useCurrency();
  const searchParams = useSearchParams();
  const checkoutMode: 'cart' | 'buyNow' = searchParams.get('mode') === 'buy-now' ? 'buyNow' : 'cart';
  const cart = useStore((s) => s.cart), buyNowItem = useStore((s) => s.buyNowItem), products = useStore((s) => s.products), completeOrder = useStore((s) => s.completeOrder);
  const items = useMemo(() => checkoutMode === 'buyNow' ? (buyNowItem ? [buyNowItem] : []) : cart, [cart, buyNowItem, checkoutMode]);
  const subtotal = items.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity, 0);
  const [customer, setCustomer] = useState<Customer>({ name: '', email: '', address: '' }), [loading, setLoading] = useState(false), [orderId, setOrderId] = useState(''), [mockCard, setMockCard] = useState('4242 4242 4242 4242'), [orderError, setOrderError] = useState(''), [orderTotal, setOrderTotal] = useState(0);
  const update = (field: keyof Customer, value: string) => setCustomer((s) => ({ ...s, [field]: value }));
  const submit = (e: FormEvent) => { e.preventDefault(); if (!items.length || loading) return; setOrderError(''); setLoading(true); window.setTimeout(() => { const id = completeOrder(customer, checkoutMode); if (id) { setOrderTotal(subtotal); setOrderId(id); } else setOrderError('One or more pieces no longer have enough stock. Please review your bag and try again.'); setLoading(false); }, 1450); };
  if (orderId) return <main className="confirmation-page"><div className="confirmation-card"><div className="confirmation-icon"><Check size={30} /></div><span className="eyebrow">ORDER CONFIRMED / DEMO</span><h1>It's yours<span>.</span></h1><p>Your order has been created successfully. This was a simulated checkout; no payment was processed.</p><div className="order-id"><span>DEMO ORDER NUMBER</span><b>{orderId}</b></div><div className="confirmation-meta"><div><span>SHIP TO</span><b>{customer.name}</b><small>{customer.address}</small></div><div><span>ORDER TOTAL</span><b>{formatAmount(orderTotal)}</b><small>Demo payment · Not charged</small></div></div><Link href="/" className="dark-btn">Back to the store <ArrowRight size={16} /></Link><span className="confirmation-foot">THANK YOU FOR GIVING THESE PIECES ANOTHER STORY.</span></div></main>;
  return <main className="commerce-page checkout-page"><header className="commerce-header"><Link href="/" className="brand-lockup"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link><span className="commerce-step">CHECKOUT / DEMO MODE</span><CurrencySwitcher tone="light" /><div className="mock-lock"><LockKeyhole size={13} /> SECURE DEMO</div></header>
    <div className="commerce-content"><div className="checkout-title"><Link href="/cart" className="back-text"><ArrowLeft size={14} /> BACK TO BAG</Link><span className="eyebrow">ALMOST THERE</span><h1>Make it <em>yours.</em></h1><p>Tell us where to send your find.</p></div>
      {!items.length ? <div className="commerce-empty"><h2>Your bag is empty.</h2><p>Add a piece before checking out.</p><Link href="/" className="dark-btn">Browse the store <ArrowRight size={16} /></Link></div> : <form className="checkout-layout" onSubmit={submit}>
        <section className="checkout-form"><div className="form-section"><div className="form-section-heading"><span>01</span><div><h2>Delivery details</h2><p>Where should your order find you?</p></div></div><label>FULL NAME<input required value={customer.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" /></label><label>EMAIL ADDRESS<input required type="email" value={customer.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" /></label><label>DELIVERY ADDRESS<textarea required value={customer.address} onChange={(e) => update('address', e.target.value)} placeholder="Street, area, city" rows={3} /></label></div>
          <div className="form-section payment-section"><div className="form-section-heading"><span>02</span><div><h2>Payment method</h2><p>Simulation only. No card will be charged.</p></div></div><div className="payment-shell"><div className="payment-shell-head"><span className="payment-logo">stripe<span> / paystack</span></span><span className="demo-pill">DEMO ONLY</span></div><label>DEMO CARD NUMBER<input value={mockCard} onChange={(e) => setMockCard(e.target.value)} aria-label="Demo card number" /></label><div className="payment-input-row"><label>EXPIRY<input value="12 / 29" readOnly /></label><label>CVV<input value="•••" readOnly /></label></div><div className="mock-payment-note"><ShieldCheck size={15} /><span>Mock payment shell. Entering details does not authorise a transaction.</span></div></div></div>
          <button type="submit" className="place-order-btn" disabled={loading}>{loading ? <><span className="loading-ring" /> CREATING DEMO ORDER…</> : <>PLACE DEMO ORDER <ArrowRight size={16} /></>}</button><p className="no-charge-note">No real payment processing, validation or charges. Stock updates only in this demo.</p>{orderError && <p className="checkout-stock-error" role="alert">{orderError}</p>}
        </section>
        <aside className="checkout-summary"><span className="eyebrow">YOUR FINDS</span><h2>Order summary</h2><div className="checkout-items">{items.map((line) => { const p = products.find((x) => x.id === line.productId); if (!p) return null; return <div className="checkout-item" key={line.productId + '-' + line.size}><div className="checkout-item-image"><img src={frontAsset(p)} alt={p.name} /><span>{line.quantity}</span></div><div><b>{p.name}</b><small>Size {line.size}</small></div><strong>{formatAmount(p.price * line.quantity)}</strong></div>; })}</div><div className="summary-line"><span>Subtotal</span><b>{formatAmount(subtotal)}</b></div><div className="summary-line"><span>Shipping</span><span>Calculated later</span></div><div className="summary-total"><span>Total</span><b>{formatAmount(subtotal)}</b></div><div className="summary-demo-note">THIS IS A DEMO PURCHASE. YOU WILL NOT BE CHARGED.</div></aside>
      </form>}
    </div><footer className="commerce-footer"><span>THRIFTWITHIZZY © 2026</span><span>GOOD CLOTHES. SECOND STORIES.</span></footer>
  </main>;
}


export default function CheckoutPage() {
  return <Suspense fallback={<main className="commerce-page checkout-page"><div className="commerce-content"><p>Loading checkout…</p></div></main>}>
    <CheckoutContent />
  </Suspense>;
}
