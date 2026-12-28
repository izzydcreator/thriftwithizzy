'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShoppingBag, X } from 'lucide-react';
import Link from 'next/link';
import { categories, Product, sideAsset, frontAsset } from '@/lib/catalog';
import CurrencySwitcher from '@/components/CurrencySwitcher';
import { useCurrency } from '@/lib/currency';
import { cartCount, cartKey, useStore } from '@/lib/store';

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };

function StoreHeader({ count, onCart, view, onBack }: { count: number; onCart: () => void; view: 'landing' | 'rack'; onBack: () => void }) {
  const brand = <><span>thrift<span className="brand-light">withizzy</span></span></>;
  return <header className={'store-header' + (view === 'rack' ? ' store-header-rack' : '')}>
    {view === 'rack' && <button className="back-landing-link" onClick={onBack} aria-label="Return to homepage"><ArrowLeft size={18} /></button>}
    {view === 'rack'
      ? <button className="brand-lockup header-brand-button header-rack-brand" onClick={onBack} aria-label="Back to landing">{brand}</button>
      : <Link href="/" className="brand-lockup" aria-label="thriftwithizzy home">{brand}</Link>}
    <CurrencySwitcher tone="dark" />
    <button className="cart-trigger" onClick={onCart} aria-label={'Open bag, ' + count + ' items'}><ShoppingBag size={19} /><span className="cart-count-badge" aria-hidden="true" data-count={count}>{count}</span></button>
  </header>;
}

function CartQuickView({ open, close }: { open: boolean; close: () => void }) {
  const { formatAmount } = useCurrency();
  const cart = useStore((s) => s.cart), products = useStore((s) => s.products), remove = useStore((s) => s.removeFromCart), setBuyNowItem = useStore((s) => s.setBuyNowItem);
  const subtotal = cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity, 0);
  return <AnimatePresence>{open && <>
    <motion.button className="drawer-scrim" onClick={close} aria-label="Close bag" {...fade} />
    <motion.aside className="quick-cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 29, stiffness: 260 }}>
      <div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h3>The bag <span>({cartCount(cart)})</span></h3></div><button className="icon-btn" onClick={close} aria-label="Close"><X /></button></div>
      {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={28} /><h4>Your bag is taking a breather.</h4><p>Find something worth taking home.</p><button className="dark-btn" onClick={close}>Keep browsing</button></div> : <>
        <div className="quick-cart-lines">{cart.map((line) => { const p = products.find((x) => x.id === line.productId); if (!p) return null; return <div className="quick-line" key={cartKey(line.productId, line.size)}><img src={frontAsset(p)} alt={p.name} /><div className="quick-line-info"><strong>{p.name}</strong><span>Size {line.size} · Qty {line.quantity}</span><b>{formatAmount(p.price * line.quantity)}</b></div><button className="remove-mini" onClick={() => remove(line.productId, line.size)} aria-label={'Remove ' + p.name}><X size={15} /></button></div>; })}</div>
        <div className="quick-cart-bottom"><div className="subtotal-row"><span>Subtotal</span><strong>{formatAmount(subtotal)}</strong></div><p>Shipping calculated at the next step.</p><Link href="/cart" className="outline-btn" onClick={close}>View bag</Link><Link href="/checkout?mode=cart" className="dark-btn" onClick={() => { setBuyNowItem(null); close(); }}>Continue to checkout <ArrowRight size={16} /></Link></div>
      </>}
    </motion.aside>
  </>}</AnimatePresence>;
}

function ShopFooter({ onBrowse }: { onBrowse: () => void }) {
  const contactEmail = 'hello@thriftwithizzy.com';
  const contactHref = `mailto:${contactEmail}?subject=ThriftWithIzzy%20enquiry`;
  const questionsHref = `mailto:${contactEmail}?subject=Sizing%20and%20FAQ%20enquiry`;
  return <footer className="shop-footer" id="about">
    <div className="shop-footer-main">
      <div className="shop-footer-brand">
        <span className="shop-footer-label">THRIFTWITHIZZY / 001</span>
        <p>Good clothes deserve<br /><em>another life.</em></p>
      </div>
      <nav className="shop-footer-nav" aria-label="Footer links">
        <span className="shop-footer-label">EXPLORE</span>
        <button type="button" onClick={onBrowse}>Browse store <ArrowUpRight size={13} /></button>
        <Link href="/cart">Bag / Cart</Link>
        <Link href="/lookbook">The Lookbook</Link>
        <Link href="/build-a-fit">Build a Fit</Link>
        <a href={questionsHref}>Size guide / FAQ</a>
      </nav>
      <div className="shop-footer-contact">
        <span className="shop-footer-label">NEED A HAND?</span>
        <a href={contactHref}>Contact us <ArrowUpRight size={14} /></a>
        <small>{contactEmail}</small>
      </div>
    </div>
    <div className="shop-footer-bottom">
      <span>© 2026 ThriftWithIzzy. All rights reserved.</span>
      <span>Made for re-wear. · Scroll less. Discover more.</span>
    </div>
  </footer>;
}

function Landing({ enter }: { enter: () => void }) {
  return <motion.main className="landing" {...fade} transition={{ duration: .7 }}>
    <div className="landing-noise" />
    <div className="landing-content">
      <div className="landing-copy"><span className="eyebrow light-eyebrow"><i /> NOT NEW. NOT ORDINARY.</span><h1>Good clothes.<br /><em>Second</em> stories.</h1><p>Pre-loved pieces with plenty of life left in them. Come in, take your time, find your next favourite.</p><div className="landing-ctas"><button className="landing-primary" onClick={enter}>Browse the store <ArrowUpRight size={17} /></button><Link href="/lookbook" className="landing-secondary">THE LOOKBOOK <ArrowUpRight size={15}/></Link></div><Link href="/build-a-fit" className="landing-buildfit-link">Or build an outfit from the wardrobe <ArrowUpRight size={12}/></Link>
        <details className="navigation-guide">
          <summary><span>HOW TO NAVIGATE</span><span className="navigation-guide-toggle">4 QUICK TIPS <ArrowRight size={12} /></span></summary>
          <ol className="navigation-guide-list">
            <li><b>01</b><span><strong>Choose a section.</strong> Tap Shirts, Jackets, Pants or Accessories to jump straight there, or drag or swipe the rail to browse.</span></li>
            <li><b>02</b><span><strong>Explore a piece.</strong> Tap a garment for its details, choose your size, then add it to Bag or select Buy Now.</span></li>
            <li><b>03</b><span><strong>Build a look.</strong> Browse the Lookbook for curated edits, or use Build a Fit to combine pieces and select sizes.</span></li>
            <li><b>04</b><span><strong>Use your shortcuts.</strong> Tap the thriftwithizzy wordmark to return home. The floating Bag icon shows your item count and opens your bag.</span></li>
          </ol>
        </details>
        <span className="landing-footnote">A LITTLE LESS NEW. A LOT MORE YOU.</span></div>
      <div className="landing-visual"><div className="landing-visual-orbit orbit-one" /><div className="landing-visual-orbit orbit-two" /><div className="hero-photo-main"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=88" alt="Curated clothing and wardrobe pieces" /></div><div className="hero-photo-small"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=88" alt="Editorial fashion styling" /></div><div className="floating-stamp"><span>CURATED</span><b>WITH<br />INTENTION</b><span>VOL. 001 — TWI</span></div><div className="hero-caption"><span>01 — THE COLLECTION</span><span>FOUND, NOT FOLLOWED.</span></div></div>
    </div>
    <ShopFooter onBrowse={enter} />
  </motion.main>;
}

function RackGarment({ product, onClick }: { product: Product; onClick: () => void }) {
  const { formatAmount } = useCurrency();
  const out = product.stock < 1;
  return <motion.button layout className={'rack-piece' + (out ? ' is-out-of-stock' : '')} onClick={onClick} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 19 }} aria-label={'Inspect ' + product.name + (out ? ', out of stock' : '')}>
    <span className="rack-piece-halo" /><img className="rack-side-art" src={sideAsset(product)} alt="" draggable={false} />
    {out && <span className="rack-out-label">OUT OF STOCK</span>}
    <span className="rack-piece-price">{formatAmount(product.price)}</span><span className="rack-piece-name">{product.name}</span>
  </motion.button>;
}

function EndlessRack({ products, onSelect }: { products: Product[]; onSelect: (p: Product) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const suppressClick = useRef(false);
  const visibleProducts = useMemo(() => products.filter((p) => !p.hidden), [products]);
  const [activeCategory, setActiveCategory] = useState<string>('shirts');
  const updateActiveCategory = () => {
    const container = scrollRef.current;
    if (!container) return;
    const marker = container.getBoundingClientRect().left + 32;
    const sections = Array.from(container.querySelectorAll<HTMLElement>('[data-rack-category]'));
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().left <= marker) current = section;
      else break;
    }
    if (current?.dataset.rackCategory) setActiveCategory(current.dataset.rackCategory);
  };
  const scrollToCategory = (categoryId: string) => {
    const container = scrollRef.current;
    const target = container?.querySelector<HTMLElement>('[data-rack-category="' + categoryId + '"]');
    if (!container || !target) return;
    const nextLeft = container.scrollLeft + target.getBoundingClientRect().left - container.getBoundingClientRect().left - 22;
    setActiveCategory(categoryId);
    container.scrollTo({ left: Math.max(0, nextLeft), behavior: 'smooth' });
  };
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const marker = container.getBoundingClientRect().left + 32;
    const sections = Array.from(container.querySelectorAll<HTMLElement>('[data-rack-category]'));
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().left <= marker) current = section;
      else break;
    }
    if (current?.dataset.rackCategory) setActiveCategory(current.dataset.rackCategory);
  }, []);
  const stopDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (drag.current.moved) { suppressClick.current = true; window.setTimeout(() => { suppressClick.current = false; }, 120); }
  };
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { active: true, startX: e.clientX, startScroll: e.currentTarget.scrollLeft, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || !scrollRef.current) return;
    const delta = e.clientX - drag.current.startX;
    if (Math.abs(delta) > 6) drag.current.moved = true;
    if (drag.current.moved) scrollRef.current.scrollLeft = drag.current.startScroll - delta;
  };
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    const movement = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (movement !== 0) { e.preventDefault(); scrollRef.current.scrollLeft += movement; }
  };
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); suppressClick.current = false; }
  };
  return <section className="endless-rack-scene">
    <div className="rack-concrete-grain" /><div className="rack-wall-mark"><span>THRIFTWITHIZZY</span><i /> <span>CURATED SECONDHAND / 001</span></div>
    <div className="rack-scene-heading"><span className="eyebrow">THE WARDROBE / 20 FINDS</span><h2>Take your <em>time.</em></h2><p>Twenty pieces. One long rail. Find the one that feels like yours.</p></div>
    <div className="rack-scroll-hint"><span>←</span> DRAG OR SWIPE TO BROWSE <span>→</span></div>
    <nav className="rack-category-nav" aria-label="Browse wardrobe categories">
      {categories.map((category) => <button type="button" key={category.id} className={"rack-category-tab" + (activeCategory === category.id ? " is-active" : "")} onClick={() => scrollToCategory(category.id)} aria-pressed={activeCategory === category.id}>
        {category.id === 'outerwear' ? 'JACKETS' : category.id === 'pants' ? 'PANTS' : category.title.toUpperCase()}
      </button>)}
    </nav>
    <div ref={scrollRef} className="rack-scroll" onScroll={updateActiveCategory} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stopDrag} onPointerCancel={stopDrag} onLostPointerCapture={stopDrag} onWheel={onWheel} onClickCapture={onClickCapture} aria-label="Endless horizontal wardrobe rack">
      <div className="rack-track"><div className="rack-track-pipe" /><div className="rack-track-lower-pipe" />
        {categories.map((category, categoryIndex) => {
          const sectionProducts = visibleProducts.filter((p) => p.category === category.id);
          const sectionTitle = category.id === 'pants' ? 'PANTS' : category.title.toUpperCase();
          return <section className="rack-category" key={category.id} aria-label={category.title} data-rack-category={category.id}>
            <div className="rack-category-heading"><span className={categoryIndex === 0 ? "rack-section-marker" : "rack-transition-marker"}>{String(categoryIndex + 1).padStart(2, '0')} / {sectionTitle}</span><small>{String(sectionProducts.length).padStart(2, '0')} PIECES</small></div>
            <div className="rack-category-pieces">{sectionProducts.length ? sectionProducts.map((p) => <RackGarment key={p.id} product={p} onClick={() => onSelect(p)} />) : <div className="rack-empty-category">No pieces on this section just yet.</div>}</div>
          </section>;
        })}
        <div className="rack-end-marker"><span>END OF THIS DROP</span><b>MORE STORIES SOON.</b></div>
      </div>
    </div>
    <div className="rack-scene-footer"><span>ONE-OFF FINDS. WHEN THEY'RE GONE, THEY'RE GONE.</span><span>GOOD CLOTHES DESERVE ANOTHER LIFE.</span></div>
  </section>;
}

function ProductModal({ product, onClose, onAdd, onBuy }: { product: Product; onClose: () => void; onAdd: (p: Product, size: string) => void; onBuy: (p: Product, size: string) => void }) {
  const { formatAmount } = useCurrency();
  const [size, setSize] = useState(product.sizes[0] ?? 'OS');
  const [added, setAdded] = useState(false);
  const out = product.stock < 1;
  useEffect(() => { setSize(product.sizes[0] ?? 'OS'); setAdded(false); }, [product.id, product.sizes]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [onClose]);
  return <AnimatePresence>
    <motion.button className="product-modal-scrim" aria-label="Close product details" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
    <motion.div className="product-modal-shell" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" initial={{ opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .985 }} transition={{ type: 'spring', stiffness: 230, damping: 25 }}>
      <button className="product-modal-close" onClick={onClose} aria-label="Close product"><X size={18} /></button>
      <div className="product-modal-visual"><span className="eyebrow">THE FIND / {categories.find((c) => c.id === product.category)?.title.toUpperCase()}</span><img className="product-modal-image" src={frontAsset(product)} alt={product.name} /><span className="product-modal-image-caption">FRONT VIEW / OBJECT NO. {product.id.toUpperCase()}</span></div>
      <div className="product-modal-details"><span className="eyebrow">PRE-LOVED. RE-LOVED.</span><h2 id="product-modal-title">{product.name}<span>.</span></h2><div className="product-modal-price">{formatAmount(product.price)} <small>· {product.colour}</small></div>
        {product.badge && <span className="product-modal-tag">{product.badge}</span>}<p className="product-modal-description">{product.description}</p>
        <section className="garment-passport" aria-label="Garment passport">
          <div className="garment-passport-heading"><div><span className="eyebrow">THE GARMENT PASSPORT</span><h3>Know the piece.</h3></div><span className="passport-one-off">ONE-OFF FIND</span></div>
          <dl className="garment-passport-grid">
            <div><dt>CONDITION</dt><dd>{product.condition || 'Not yet recorded'}</dd></div>
            <div><dt>MATERIAL</dt><dd>{product.material || 'Not yet recorded'}</dd></div>
            <div className="passport-measurements"><dt>MEASUREMENTS</dt><dd>{product.measurements || 'Not yet recorded'}</dd></div>
            <div className="passport-fit-notes"><dt>FIT NOTES</dt><dd>{product.fitNotes || 'No additional fit notes yet.'}</dd></div>
          </dl>
          {(!product.condition || !product.material || !product.measurements) && <p className="passport-pending-note">Some details are still being added. Please use the available size options as a guide.</p>}
        </section>
        <div className={'product-modal-stock' + (out ? ' out' : '')}><span>AVAILABILITY</span><b>{out ? 'OUT OF STOCK' : product.stock + (product.stock === 1 ? ' PIECE LEFT' : ' PIECES LEFT')}</b></div>
        <div className="product-modal-size-heading"><span>SELECT SIZE</span><small>SIZE / FIT</small></div><div className="product-modal-sizes">{product.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={s === size ? 'selected' : ''} disabled={out}>{s}</button>)}</div>
        {out && <div className="product-modal-out-note">This piece has found its next home. Check back for new finds.</div>}
        <div className="product-modal-actions"><button className="product-modal-add" disabled={out} onClick={() => { onAdd(product, size); setAdded(true); window.setTimeout(() => setAdded(false), 1600); }}>{added ? <><Check size={16} /> ADDED TO BAG</> : <>ADD TO BAG <ArrowUpRight size={16} /></>}</button><button className="product-modal-buy" disabled={out} onClick={() => onBuy(product, size)}>BUY THIS PIECE NOW <ArrowRight size={15} /></button></div>
        <div className="product-modal-foot"><span>✳ ONE-OFF FINDS</span><span>RE-WEAR. REPEAT.</span></div>
      </div>
    </motion.div>
  </AnimatePresence>;
}

export default function Home() {
  const [view, setView] = useState<'landing' | 'rack'>('landing');
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  useEffect(() => { if (new URLSearchParams(window.location.search).get('view') === 'rack') setView('rack'); }, []);
  const products = useStore((s) => s.products);
  const cart = useStore((s) => s.cart);
  const addToCart = useStore((s) => s.addToCart);
  const setBuyNowItem = useStore((s) => s.setBuyNowItem);
  const count = cartCount(cart);
  const focused = focusedId ? products.find((p) => p.id === focusedId) ?? null : null;
  const buy = (p: Product, size: string) => { setBuyNowItem({ productId: p.id, size, quantity: 1 }); window.location.href = '/checkout?mode=buy-now'; };
  return <main className="store-app">
    <StoreHeader count={count} onCart={() => setCartOpen(true)} view={view} onBack={() => { setFocusedId(null); setView('landing'); }} />
    {view === 'landing' ? <Landing enter={() => setView('rack')} /> : <><EndlessRack products={products} onSelect={(p) => setFocusedId(p.id)} /><ShopFooter onBrowse={() => { setView('rack'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} /></>}
    <AnimatePresence>{focused && <ProductModal key={focused.id} product={focused} onClose={() => setFocusedId(null)} onAdd={(p, size) => addToCart(p.id, size)} onBuy={buy} />}</AnimatePresence>
    <CartQuickView open={cartOpen} close={() => setCartOpen(false)} />
  </main>;
}
