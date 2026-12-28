'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShoppingBag, X } from 'lucide-react';
import { CategoryId, Product, frontAsset } from '@/lib/catalog';
import { cartCount, useStore } from '@/lib/store';
import { useCurrency } from '@/lib/currency';
import CurrencySwitcher from '@/components/CurrencySwitcher';

type Slot = { id: CategoryId; title: string; eyebrow: string; required: boolean; note: string };
type OutfitSelection = { productId: string; size: string };
type OutfitSelections = Partial<Record<CategoryId, OutfitSelection>>;
const SLOTS: Slot[] = [
  { id: 'shirts', title: 'Start with a top', eyebrow: '01 / THE FOUNDATION', required: true, note: 'The piece that sets the tone.' },
  { id: 'pants', title: 'Find your bottom', eyebrow: '02 / THE SILHOUETTE', required: true, note: 'Balance the shape and proportion.' },
  { id: 'outerwear', title: 'Add a layer', eyebrow: '03 / THE EXTRA LAYER', required: false, note: 'Optional. A little more character.' },
  { id: 'accessories', title: 'Finish the fit', eyebrow: '04 / THE DETAILS', required: false, note: 'The final detail, if it feels right.' },
];

export default function BuildAFitPage() {
  const products = useStore((state) => state.products);
  const cart = useStore((state) => state.cart);
  const { formatAmount } = useCurrency();
  const [activeSlot, setActiveSlot] = useState<CategoryId>('shirts');
  const [picks, setPicks] = useState<OutfitSelections>({});
  const [feedback, setFeedback] = useState('');
  const [added, setAdded] = useState(false);
  const visibleProducts = useMemo(() => products.filter((product) => !product.hidden), [products]);
  const selected = SLOTS.flatMap((slot) => {
    const pick = picks[slot.id];
    if (!pick) return [];
    const product = visibleProducts.find((item) => item.id === pick.productId);
    return product ? [{ slot, product, size: pick.size }] : [];
  });
  const availableTotal = selected.filter((item) => item.product.stock > 0).reduce((sum, item) => sum + item.product.price, 0);
  const unavailableSelected = selected.filter((item) => item.product.stock < 1).length;
  const currentSlot = SLOTS.find((slot) => slot.id === activeSlot) ?? SLOTS[0];
  const options = visibleProducts.filter((product) => product.category === activeSlot && product.stock > 0);
  const chooseProduct = (product: Product) => {
    const existing = picks[activeSlot];
    if (existing?.productId === product.id) {
      setPicks((current) => { const next = { ...current }; delete next[activeSlot]; return next; });
      setAdded(false); setFeedback(''); return;
    }
    setPicks((current) => ({ ...current, [activeSlot]: { productId: product.id, size: product.sizes[0] || 'OS' } }));
    setAdded(false); setFeedback('');
  };
  const chooseSize = (productId: string, size: string) => {
    setPicks((current) => ({ ...current, [activeSlot]: { productId, size } }));
    setAdded(false); setFeedback('');
  };
  const addOutfitToBag = () => {
    if (!selected.length) { setFeedback('Choose at least one piece to build your fit.'); return; }
    let addedCount = 0;
    const unavailable: string[] = [];
    selected.forEach(({ product, size }) => {
      const latest = useStore.getState().products.find((item) => item.id === product.id);
      if (!latest || latest.hidden || latest.stock < 1) { unavailable.push(product.name); return; }
      const alreadyInBag = useStore.getState().cart.filter((line) => line.productId === product.id).reduce((sum, line) => sum + line.quantity, 0);
      if (alreadyInBag >= latest.stock) { unavailable.push(product.name); return; }
      useStore.getState().addToCart(product.id, size);
      const after = useStore.getState().cart.filter((line) => line.productId === product.id).reduce((sum, line) => sum + line.quantity, 0);
      if (after > alreadyInBag) addedCount += 1; else unavailable.push(product.name);
    });
    if (addedCount > 0) {
      setAdded(true);
      setFeedback(addedCount + ' ' + (addedCount === 1 ? 'piece' : 'pieces') + ' added to your bag' + (unavailable.length ? ' · ' + unavailable.length + ' no longer available' : '') + '.');
    } else {
      setAdded(false);
      setFeedback(unavailable.length ? 'Stock changed while you were building this fit. Review the available pieces and try again.' : 'Choose a piece before adding your fit to the bag.');
    }
  };
  const requiredReady = Boolean(picks.shirts && picks.pants);

  return <main className="buildfit-page">
    <header className="store-header buildfit-header">
      <Link href="/" className="brand-lockup" aria-label="ThriftWithIzzy home"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link>
      <span className="buildfit-header-label">THE OUTFIT STUDIO / 001</span>
      <CurrencySwitcher tone="dark"/>
      <Link href="/cart" className="cart-trigger" aria-label={'Open bag, ' + cartCount(cart) + ' items'}><ShoppingBag size={17}/><span>Bag</span><b>{cartCount(cart)}</b></Link>
    </header>

    <section className="buildfit-hero">
      <div className="buildfit-hero-meta"><Link href="/lookbook"><ArrowLeft size={13}/> BACK TO THE LOOKBOOK</Link><span>THRIFTWITHIZZY / STYLE STUDIO</span></div>
      <div className="buildfit-hero-copy"><span className="eyebrow">YOUR PIECES. YOUR COMBINATION.</span><h1>Build a <em>fit.</em></h1><p>Start with a piece you love. Add the rest at your own pace. Every combination is yours to make.</p></div>
      <span className="buildfit-hero-stamp"><b>MAKE<br/>IT YOURS</b><small>VOL. 001 / TWI</small></span>
      <div className="buildfit-hero-foot"><span>ONE-OFF FINDS</span><span>BUILT FROM THE CURRENT WARDROBE</span></div>
    </section>

    <section className="buildfit-workspace">
      <div className="buildfit-workspace-intro"><div><span className="eyebrow">THE OUTFIT BUILDER / 01</span><h2>Put it <em>together.</em></h2></div><p>Choose one piece per section. Tops and bottoms form the base; layers and accessories are yours to add or skip.</p></div>
      <div className="buildfit-grid">
        <section className="buildfit-picker" aria-label="Choose garments">
          <div className="buildfit-step-tabs" role="tablist" aria-label="Outfit sections">
            {SLOTS.map((slot, index) => <button key={slot.id} role="tab" aria-selected={activeSlot === slot.id} className={activeSlot === slot.id ? 'is-active' : ''} onClick={() => setActiveSlot(slot.id)}><span>{String(index + 1).padStart(2, '0')}</span><b>{slot.id === 'outerwear' ? 'Layer' : slot.id === 'accessories' ? 'Details' : slot.id === 'shirts' ? 'Top' : 'Bottom'}</b>{picks[slot.id] && <Check size={13}/>}</button>)}
          </div>
          <div className="buildfit-picker-heading"><div><span className="eyebrow">{currentSlot.eyebrow}{!currentSlot.required ? ' / OPTIONAL' : ''}</span><h3>{currentSlot.title}<span>.</span></h3><p>{currentSlot.note}</p></div><span>{options.length.toString().padStart(2, '0')} AVAILABLE</span></div>
          <div className="buildfit-products">
            {options.map((product) => {
              const selectedHere = picks[activeSlot]?.productId === product.id;
              const selectedSize = selectedHere ? picks[activeSlot]?.size : product.sizes[0] || 'OS';
              return <article className={'buildfit-product-card' + (selectedHere ? ' is-selected' : '')} key={product.id}>
                <button className="buildfit-product-select" onClick={() => chooseProduct(product)} aria-pressed={selectedHere}>
                  <span className="buildfit-product-image"><img src={frontAsset(product)} alt={product.name}/>{selectedHere && <i><Check size={14}/></i>}</span>
                  <span className="buildfit-product-info"><b>{product.name}</b><small>{product.colour} · {product.stock} available</small><strong>{formatAmount(product.price)}</strong></span>
                </button>
                {selectedHere && <label className="buildfit-size">SIZE<select value={selectedSize} onChange={(event) => chooseSize(product.id, event.target.value)}>{product.sizes.map((size) => <option key={size} value={size}>{size}</option>)}</select></label>}
              </article>;
            })}
            {options.length === 0 && <div className="buildfit-empty">Nothing available in this section right now. Try another part of the wardrobe.</div>}
          </div>
          {!currentSlot.required && <p className="buildfit-optional-note">You can skip this section and still keep building.</p>}
        </section>

        <aside className="buildfit-preview" aria-label="Your outfit preview">
          <div className="buildfit-preview-heading"><div><span className="eyebrow">THE FIT / LIVE PREVIEW</span><h3>Your combination.</h3></div><span>{selected.length.toString().padStart(2, '0')} / 04</span></div>
          <div className="buildfit-preview-stage">
            {SLOTS.map((slot) => {
              const pick = picks[slot.id];
              const product = pick ? visibleProducts.find((item) => item.id === pick.productId) : undefined;
              return <div key={slot.id} className={'buildfit-preview-slot slot-' + slot.id + (product ? ' has-piece' : '')}>
                {product ? <><img src={frontAsset(product)} alt={product.name}/><span>{slot.id === 'outerwear' ? 'LAYER' : slot.id === 'accessories' ? 'DETAIL' : slot.id.toUpperCase()}</span><button onClick={() => setPicks((current) => { const next = { ...current }; delete next[slot.id]; return next; })} aria-label={'Remove ' + product.name}><X size={12}/></button></> : <><span>{slot.id === 'outerwear' ? 'LAYER' : slot.id === 'accessories' ? 'DETAIL' : slot.id.toUpperCase()}</span><b>{slot.required ? 'CHOOSE A PIECE' : 'OPTIONAL'}</b></>}
              </div>;
            })}
            {!selected.length && <div className="buildfit-preview-empty"><span>✳</span><b>YOUR FIT STARTS HERE.</b><small>Choose a shirt or top to begin.</small></div>}
          </div>
          <div className="buildfit-selected-list">
            {selected.length ? selected.map(({ slot, product, size }) => <div className="buildfit-selected-line" key={slot.id}><span>{slot.id.toUpperCase()} / {size}</span><b>{product.name}</b><strong>{formatAmount(product.price)}</strong></div>) : <p>Nothing selected yet. Pick a piece to see it in your edit.</p>}
          </div>
          <div className="buildfit-totals"><span>AVAILABLE FIT TOTAL</span><strong>{formatAmount(availableTotal)}</strong></div>
          <p className="buildfit-total-note">{unavailableSelected ? unavailableSelected + ' selected ' + (unavailableSelected === 1 ? 'piece is' : 'pieces are') + ' no longer available. Remove them to update your fit.' : !requiredReady ? 'For a complete outfit, choose a top and a bottom. You can still add any selected pieces.' : selected.length + ' pieces selected · Shipping calculated at checkout.'}</p>
          <button className="buildfit-add-button" onClick={addOutfitToBag} disabled={!selected.length}>{added ? <><Check size={15}/> ADDED TO BAG</> : <>ADD SELECTED PIECES TO BAG <ArrowRight size={15}/>}</button>
          {feedback && <p className="buildfit-feedback" role="status">{feedback} <Link href="/cart">View bag <ArrowUpRight size={12}/></Link></p>}
          <div className="buildfit-preview-foot"><span>ONE-OFF FINDS. ONE-OF-YOUR-OWN FIT.</span><Link href="/lookbook">NEED INSPIRATION? VIEW THE LOOKBOOK <ArrowUpRight size={12}/></Link></div>
        </aside>
      </div>
    </section>
    <footer className="buildfit-footer"><Link href="/" className="brand-lockup"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link><span>GOOD CLOTHES DESERVE ANOTHER LIFE.</span><Link href="/?view=rack">BACK TO THE WARDROBE <ArrowLeft size={13}/></Link></footer>
  </main>;
}
