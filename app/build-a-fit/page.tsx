'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShoppingBag, X } from 'lucide-react';
import { CategoryId, Product, frontAsset } from '@/lib/catalog';
import { cartCount, useStore } from '@/lib/store';
import { useCurrency } from '@/lib/currency';
import CurrencySwitcher from '@/components/CurrencySwitcher';

type GarmentChoice = { productId: string; size: string };
type OutfitChoices = Record<string, GarmentChoice>;
type SelectedGarment = { slotId: CategoryId; product: Product; size: string };

const SLOTS = [
  { id: 'shirts' as CategoryId, label: 'TOP', title: 'Start with a top', note: 'The piece that sets the tone.', required: true },
  { id: 'pants' as CategoryId, label: 'BOTTOM', title: 'Find your bottom', note: 'Balance the shape and proportion.', required: true },
  { id: 'outerwear' as CategoryId, label: 'LAYER', title: 'Add a layer', note: 'Optional. A little more character.', required: false },
  { id: 'accessories' as CategoryId, label: 'DETAIL', title: 'Finish the fit', note: 'The final detail, if it feels right.', required: false },
];

export default function BuildAFitPage() {
  const products = useStore((state) => state.products);
  const cart = useStore((state) => state.cart);
  const currency = useCurrency();
  const [activeSlot, setActiveSlot] = useState<CategoryId>('shirts');
  const [choices, setChoices] = useState<OutfitChoices>({});
  const [feedback, setFeedback] = useState('');
  const [added, setAdded] = useState(false);
  const visibleProducts = products.filter((product) => !product.hidden);
  const selected: SelectedGarment[] = [];

  SLOTS.forEach((slot) => {
    const choice = choices[slot.id];
    if (!choice) return;
    const product = visibleProducts.find((item) => item.id === choice.productId);
    if (product) selected.push({ slotId: slot.id, product, size: choice.size });
  });

  const currentSlot = SLOTS.find((slot) => slot.id === activeSlot) || SLOTS[0];
  const options = visibleProducts.filter((product) => product.category === activeSlot && product.stock > 0);
  const availableTotal = selected.reduce((sum, item) => item.product.stock > 0 ? sum + item.product.price : sum, 0);
  const selectedRequiredPieces = Boolean(choices.shirts && choices.pants);

  function selectProduct(product: Product) {
    const current = choices[activeSlot];
    const next = { ...choices };
    if (current && current.productId === product.id) {
      delete next[activeSlot];
    } else {
      next[activeSlot] = { productId: product.id, size: product.sizes[0] || 'OS' };
    }
    setChoices(next);
    setAdded(false);
    setFeedback('');
  }

  function selectSize(productId: string, size: string) {
    setChoices({ ...choices, [activeSlot]: { productId, size } });
    setAdded(false);
    setFeedback('');
  }

  function removePiece(slotId: CategoryId) {
    const next = { ...choices };
    delete next[slotId];
    setChoices(next);
    setAdded(false);
    setFeedback('');
  }

  function addOutfitToBag() {
    if (!selected.length) {
      setFeedback('Choose at least one piece to build your fit.');
      return;
    }
    let addedCount = 0;
    let unavailableCount = 0;
    selected.forEach((item) => {
      const current = useStore.getState();
      const latest = current.products.find((product) => product.id === item.product.id);
      if (!latest || latest.hidden || latest.stock < 1) {
        unavailableCount += 1;
        return;
      }
      const inBag = current.cart.filter((line) => line.productId === latest.id).reduce((sum, line) => sum + line.quantity, 0);
      if (inBag >= latest.stock) {
        unavailableCount += 1;
        return;
      }
      current.addToCart(latest.id, item.size);
      const after = useStore.getState().cart.filter((line) => line.productId === latest.id).reduce((sum, line) => sum + line.quantity, 0);
      if (after > inBag) addedCount += 1;
      else unavailableCount += 1;
    });
    if (addedCount > 0) {
      setAdded(true);
      setFeedback(addedCount + ' pieces added to your bag' + (unavailableCount ? ' · ' + unavailableCount + ' unavailable' : '') + '.');
    } else {
      setAdded(false);
      setFeedback('Stock changed while you were building this fit. Review your selections and try again.');
    }
  }

  return (
    <main className="buildfit-page">
      <header className="store-header buildfit-header">
        <Link href="/" className="brand-lockup" aria-label="ThriftWithIzzy home"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link>
        <span className="buildfit-header-label">THE OUTFIT STUDIO / 001</span>
        <CurrencySwitcher tone="dark" />
        <Link href="/cart" className="cart-trigger" aria-label={'Open bag, ' + cartCount(cart) + ' items'}><ShoppingBag size={19} /><span className="cart-count-badge" aria-hidden="true" data-count={cartCount(cart)}>{cartCount(cart)}</span></Link>
      </header>

      <section className="buildfit-hero">
        <div className="buildfit-hero-meta"><Link href="/lookbook"><ArrowLeft size={13} /> BACK TO THE LOOKBOOK</Link><span>THRIFTWITHIZZY / STYLE STUDIO</span></div>
        <div className="buildfit-hero-copy"><span className="eyebrow">YOUR PIECES. YOUR COMBINATION.</span><h1>Build a <em>fit.</em></h1><p>Start with a piece you love. Add the rest at your own pace. Every combination is yours to make.</p></div>
        <span className="buildfit-hero-stamp"><b>MAKE<br />IT YOURS</b><small>VOL. 001 / TWI</small></span>
        <div className="buildfit-hero-foot"><span>ONE-OFF FINDS</span><span>BUILT FROM THE CURRENT WARDROBE</span></div>
      </section>

      <section className="buildfit-workspace">
        <div className="buildfit-workspace-intro"><div><span className="eyebrow">THE OUTFIT BUILDER / 01</span><h2>Put it <em>together.</em></h2></div><p>Choose one piece per section. Tops and bottoms form the base; layers and accessories are yours to add or skip.</p></div>
        <div className="buildfit-grid">
          <section className="buildfit-picker" aria-label="Choose garments">
            <div className="buildfit-step-tabs" role="tablist" aria-label="Outfit sections">
              {SLOTS.map((slot, index) => (
                <button key={slot.id} role="tab" aria-selected={activeSlot === slot.id} className={activeSlot === slot.id ? 'is-active' : ''} onClick={() => setActiveSlot(slot.id)}>
                  <span>{'0' + (index + 1)}</span><b>{slot.label}</b>{choices[slot.id] ? <Check size={13} /> : null}
                </button>
              ))}
            </div>
            <div className="buildfit-picker-heading"><div><span className="eyebrow">{currentSlot.title.toUpperCase()}{currentSlot.required ? '' : ' / OPTIONAL'}</span><h3>{currentSlot.title}<span>.</span></h3><p>{currentSlot.note}</p></div><span>{options.length} AVAILABLE</span></div>
            <div className="buildfit-products">
              {options.map((product) => {
                const selectedHere = choices[activeSlot] && choices[activeSlot].productId === product.id;
                const selectedSize = selectedHere ? choices[activeSlot].size : product.sizes[0] || 'OS';
                return (
                  <article className={'buildfit-product-card' + (selectedHere ? ' is-selected' : '')} key={product.id}>
                    <button className="buildfit-product-select" onClick={() => selectProduct(product)} aria-pressed={Boolean(selectedHere)}>
                      <span className="buildfit-product-image"><img src={frontAsset(product)} alt={product.name} />{selectedHere ? <i><Check size={14} /></i> : null}</span>
                      <span className="buildfit-product-info"><b>{product.name}</b><small>{product.colour} · {product.stock} available</small><strong>{currency.formatAmount(product.price)}</strong></span>
                    </button>
                    {selectedHere ? <label className="buildfit-size">SIZE<select value={selectedSize} onChange={(event) => selectSize(product.id, event.target.value)}>{product.sizes.map((size) => <option key={size} value={size}>{size}</option>)}</select></label> : null}
                  </article>
                );
              })}
              {options.length === 0 ? <div className="buildfit-empty">Nothing available in this section right now. Try another part of the wardrobe.</div> : null}
            </div>
            {!currentSlot.required ? <p className="buildfit-optional-note">You can skip this section and still keep building.</p> : null}
          </section>

          <aside className="buildfit-preview" aria-label="Your outfit preview">
            <div className="buildfit-preview-heading"><div><span className="eyebrow">THE FIT / LIVE PREVIEW</span><h3>Your combination.</h3></div><span>{selected.length} / 04</span></div>
            <div className="buildfit-preview-stage">
              {SLOTS.map((slot) => {
                const choice = choices[slot.id];
                const product = choice ? visibleProducts.find((item) => item.id === choice.productId) : undefined;
                return (
                  <div key={slot.id} className={'buildfit-preview-slot slot-' + slot.id + (product ? ' has-piece' : '')}>
                    {product ? <><img src={frontAsset(product)} alt={product.name} /><span>{slot.label}</span><button onClick={() => removePiece(slot.id)} aria-label={'Remove ' + product.name}><X size={12} /></button></> : <><span>{slot.label}</span><b>{slot.required ? 'CHOOSE A PIECE' : 'OPTIONAL'}</b></>}
                  </div>
                );
              })}
              {selected.length === 0 ? <div className="buildfit-preview-empty"><span>✳</span><b>YOUR FIT STARTS HERE.</b><small>Choose a shirt or top to begin.</small></div> : null}
            </div>
            <div className="buildfit-selected-list">
              {selected.length ? selected.map((item) => <div className="buildfit-selected-line" key={item.slotId}><span>{item.slotId.toUpperCase()} / {item.size}</span><b>{item.product.name}</b><strong>{currency.formatAmount(item.product.price)}</strong></div>) : <p>Nothing selected yet. Pick a piece to see it in your edit.</p>}
            </div>
            <div className="buildfit-totals"><span>AVAILABLE FIT TOTAL</span><strong>{currency.formatAmount(availableTotal)}</strong></div>
            <p className="buildfit-total-note">{selectedRequiredPieces ? selected.length + ' pieces selected · Shipping calculated at checkout.' : 'For a complete outfit, choose a top and a bottom. You can still add any selected pieces.'}</p>
            <button className="buildfit-add-button" onClick={addOutfitToBag} disabled={selected.length === 0}>{added ? <><Check size={15} /> ADDED TO BAG</> : <>ADD SELECTED PIECES TO BAG <ArrowRight size={15} /></>}</button>
            {feedback ? <p className="buildfit-feedback" role="status">{feedback} <Link href="/cart">View bag <ArrowUpRight size={12} /></Link></p> : null}
            <div className="buildfit-preview-foot"><span>ONE-OFF FINDS. ONE-OF-YOUR-OWN FIT.</span><Link href="/lookbook">NEED INSPIRATION? VIEW THE LOOKBOOK <ArrowUpRight size={12} /></Link></div>
          </aside>
        </div>
      </section>
      <footer className="buildfit-footer"><Link href="/" className="brand-lockup"><span className="brand-mark">t.</span><span>thrift<span className="brand-light">withizzy</span></span></Link><span>GOOD CLOTHES DESERVE ANOTHER LIFE.</span><Link href="/?view=rack">BACK TO THE WARDROBE <ArrowLeft size={13} /></Link></footer>
    </main>
  );
}
