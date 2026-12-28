'use client';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { cartCount, useStore } from '@/lib/store';
import { frontAsset } from '@/lib/catalog';
import CurrencySwitcher from '@/components/CurrencySwitcher';
import { useCurrency } from '@/lib/currency';
export default function CartPage() {
  const { formatAmount } = useCurrency();
  const cart = useStore((s) => s.cart), products = useStore((s) => s.products), setQuantity = useStore((s) => s.setQuantity), remove = useStore((s) => s.removeFromCart), setBuyNowItem = useStore((s) => s.setBuyNowItem);
  const subtotal = cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity, 0);
  return <main className="commerce-page"><header className="commerce-header"><Link href="/" className="brand-lockup"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link><span className="commerce-step">YOUR BAG / {cartCount(cart).toString().padStart(2, '0')} ITEMS</span><CurrencySwitcher tone="light" /><Link href="/" className="continue-link">KEEP BROWSING <ArrowRight size={14} /></Link></header>
    <div className="commerce-content"><div className="commerce-heading"><span className="eyebrow">THE GOOD FINDS</span><h1>Your bag<span>.</span></h1><p>Pieces worth giving a second story.</p></div>
      {cart.length === 0 ? <div className="commerce-empty"><ShoppingBag size={32} /><h2>Nothing in the bag yet.</h2><p>There are still good finds waiting on the rack.</p><Link href="/" className="dark-btn">Back to the store <ArrowRight size={16} /></Link></div> : <div className="cart-layout"><section className="cart-list">{cart.map((line) => { const p = products.find((x) => x.id === line.productId); if (!p) return null; return <article className="cart-product" key={line.productId + '-' + line.size}><img src={frontAsset(p)} alt={p.name} /><div className="cart-product-info"><span className="eyebrow">{p.colour}</span><h3>{p.name}</h3><p>Size: {line.size} · {p.stock} available</p><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(p.id, line.size, line.quantity - 1)}><Minus size={13} /></button><b>{line.quantity}</b><button aria-label="Increase quantity" onClick={() => setQuantity(p.id, line.size, line.quantity + 1)} disabled={line.quantity >= p.stock}><Plus size={13} /></button></div></div><div className="cart-product-end"><strong>{formatAmount(p.price * line.quantity)}</strong><button onClick={() => remove(p.id, line.size)} aria-label={'Remove ' + p.name}><Trash2 size={15} /> REMOVE</button></div></article>; })}</section>
        <aside className="order-summary"><span className="eyebrow">THE NUMBERS</span><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><b>{formatAmount(subtotal)}</b></div><div className="summary-line"><span>Shipping</span><span>Calculated next</span></div><div className="summary-line"><span>Discount</span><span>—</span></div><div className="summary-total"><span>Estimated total</span><b>{formatAmount(subtotal)}</b></div><p className="summary-note">This is a demo store. No real payment will be collected.</p><Link href="/checkout?mode=cart" className="dark-btn" onClick={() => setBuyNowItem(null)}>Go to checkout <ArrowRight size={16} /></Link><div className="secure-note">✳ MOCK CHECKOUT · NO CHARGES</div></aside>
      </div>}
    </div><footer className="commerce-footer"><span>THRIFTWITHIZZY © 2026</span><span>RE-WEAR. REPEAT.</span></footer>
  </main>;
}
