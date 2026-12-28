'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShoppingBag } from 'lucide-react';
import { Product, categories, frontAsset } from '@/lib/catalog';
import { cartCount, useStore } from '@/lib/store';
import { useCurrency } from '@/lib/currency';
import CurrencySwitcher from '@/components/CurrencySwitcher';

type Look = { id: string; number: string; title: string; note: string; direction: string; productIds: string[] };
const LOOKS: Look[] = [
  { id: 'everyday', number: '01', title: 'The everyday uniform', note: 'A clean starting point. Easy layers, good proportions and pieces that do the work without asking for attention.', direction: 'RELAXED / EVERYDAY / REPEAT', productIds: ['shirt-01', 'pant-01', 'acc-01'] },
  { id: 'after-hours', number: '02', title: 'After hours', note: 'A little more structure after dark. A statement layer, soft shirting and a trouser with room to move.', direction: 'TEXTURE / LAYERS / EVENING', productIds: ['shirt-03', 'outer-01', 'pant-03'] },
  { id: 'weekend', number: '03', title: 'The weekend rotation', note: 'Comfort first, character always. A heavyweight base, a throw-on layer and utility details.', direction: 'OFF-DUTY / UTILITY / COMFORT', productIds: ['shirt-02', 'outer-02', 'pant-02', 'acc-02'] },
];

function LookCard({ look, items }: { look: Look; items: Product[] }) {
  const { formatAmount } = useCurrency();
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [added, setAdded] = useState(false);
  const availableItems = items.filter((item) => item.stock > 0);
  const availableTotal = availableItems.reduce((sum, item) => sum + item.price, 0);
  const addEdit = () => {
    let addedCount = 0;
    let unavailableCount = 0;
    items.forEach((item) => {
      const latest = useStore.getState().products.find((product) => product.id === item.id);
      if (!latest || latest.hidden) return;
      const currentState = useStore.getState();
      const inBag = currentState.cart.filter((line) => line.productId === latest.id).reduce((sum, line) => sum + line.quantity, 0);
      if (latest.stock <= inBag) { unavailableCount += 1; return; }
      currentState.addToCart(latest.id, sizes[latest.id] || latest.sizes[0] || 'OS');
      const after = useStore.getState().cart.filter((line) => line.productId === latest.id).reduce((sum, line) => sum + line.quantity, 0);
      if (after > inBag) addedCount += 1;
      else unavailableCount += 1;
    });
    setAdded(addedCount > 0);
    setMessage(addedCount ? `${addedCount} ${addedCount === 1 ? 'piece' : 'pieces'} added to your bag${unavailableCount ? ` · ${unavailableCount} unavailable` : ''}.` : 'These pieces are already at their available stock limit.');
  };
  return <article className="lookbook-look" id={'look-' + look.id}>
    <div className="lookbook-look-intro"><span className="lookbook-number">EDIT / {look.number}</span><h2>{look.title}<span>.</span></h2><p>{look.note}</p><span className="lookbook-direction">{look.direction}</span></div>
    <div className="lookbook-look-content">
      <div className="lookbook-image-grid" aria-label={look.title + ' product images'}>
        {items.slice(0, 4).map((item, index) => <div className={'lookbook-image-tile lookbook-image-tile-' + index} key={item.id}><img src={frontAsset(item)} alt={item.name}/><span>{String(index + 1).padStart(2, '0')} / {categories.find((category) => category.id === item.category)?.title.toUpperCase()}</span></div>)}
        {!items.length && <div className="lookbook-empty">THIS EDIT IS CURRENTLY OUT OF ROTATION.</div>}
      </div>
      <div className="lookbook-product-list">
        <div className="lookbook-product-list-heading"><span>THE PIECES</span><span>{items.length.toString().padStart(2, '0')} ITEMS IN THIS EDIT</span></div>
        {items.map((item) => <div className="lookbook-product-row" key={item.id}>
          <img src={frontAsset(item)} alt=""/>
          <div className="lookbook-product-copy"><b>{item.name}</b><small>{item.stock > 0 ? item.stock + (item.stock === 1 ? ' available' : ' available') : 'Currently sold out'}</small></div>
          <div className="lookbook-product-buy"><strong>{formatAmount(item.price)}</strong>{item.stock > 0 && <select aria-label={'Choose size for ' + item.name} value={sizes[item.id] || item.sizes[0] || 'OS'} onChange={(event) => setSizes((current) => ({ ...current, [item.id]: event.target.value }))}>{item.sizes.map((size) => <option key={size} value={size}>{size}</option>)}</select>}</div>
        </div>)}
        <div className="lookbook-edit-total"><span>AVAILABLE EDIT TOTAL</span><strong>{formatAmount(availableTotal)}</strong></div>
        <button className="lookbook-add-button" onClick={addEdit} disabled={!availableItems.length}>{added ? <><Check size={15}/> ADDED TO BAG</> : <>ADD AVAILABLE PIECES TO BAG <ArrowRight size={15}/></>}</button>
        {message && <p className="lookbook-feedback" role="status">{message} <Link href="/cart">View bag <ArrowUpRight size={12}/></Link></p>}
      </div>
    </div>
  </article>;
}

export default function LookbookPage() {
  const products = useStore((state) => state.products);
  const cart = useStore((state) => state.cart);
  const visibleProducts = products.filter((product) => !product.hidden);
  return <main className="lookbook-page">
    <header className="store-header lookbook-header">
      <Link href="/" className="brand-lockup" aria-label="ThriftWithIzzy home"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link>
      <span className="lookbook-header-label">EDITORIAL SERIES / VOL. 001</span>
      <CurrencySwitcher tone="dark"/>
      <Link href="/cart" className="cart-trigger" aria-label={'Open bag, ' + cartCount(cart) + ' items'}><ShoppingBag size={19} /><span className="cart-count-badge" aria-hidden="true" data-count={cartCount(cart)}>{cartCount(cart)}</span></Link>
    </header>
    <section className="lookbook-hero">
      <div className="lookbook-hero-top"><span>THRIFTWITHIZZY / STYLE NOTES</span><span>001 — 003 / THE CURRENT EDITS</span></div>
      <div className="lookbook-hero-copy"><span className="eyebrow">FOUND, NOT FOLLOWED.</span><h1>Good clothes.<br/><em>Better combinations.</em></h1><p>Three ways into the wardrobe. Considered combinations built from pieces already on the rail. Choose your sizes and take the edit home.</p><div className="lookbook-hero-actions"><Link href="/?view=rack" className="lookbook-hero-link">ENTER THE WARDROBE <ArrowUpRight size={15}/></Link><Link href="/build-a-fit" className="lookbook-hero-link">BUILD YOUR OWN FIT <ArrowUpRight size={15}/></Link></div></div>
      <div className="lookbook-hero-mark"><span>THE</span><b>LOOK<br/>BOOK</b><span>THRIFTWITHIZZY / 001</span></div>
      <div className="lookbook-hero-foot"><span>ONE-OFF FINDS</span><span>STYLE THEM YOUR WAY</span></div>
    </section>
    <section className="lookbook-edits"><div className="lookbook-section-heading"><div><span className="eyebrow">THE EDITS / 001</span><h2>Start with a <em>feeling.</em></h2></div><p>Every edit is assembled from current store inventory. Choose your size for each piece, then add the available items together.</p></div>
      {LOOKS.map((look) => <LookCard key={look.id} look={look} items={look.productIds.map((id) => visibleProducts.find((product) => product.id === id)).filter((product): product is Product => Boolean(product))}/>)}
    </section>
    <footer className="lookbook-footer"><Link href="/" className="brand-lockup"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link><span>GOOD CLOTHES DESERVE ANOTHER LIFE.</span><div className="lookbook-footer-actions"><Link href="/build-a-fit">BUILD A FIT <ArrowUpRight size={12}/></Link><Link href="/?view=rack">BACK TO THE WARDROBE <ArrowLeft size={13}/></Link></div></footer>
  </main>;
}
