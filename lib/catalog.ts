export type CategoryId = 'shirts' | 'outerwear' | 'pants' | 'accessories';
export type Category = { id: CategoryId; title: string; countLabel: string; note: string };
export type Product = {
  id: string; name: string; category: CategoryId; price: number; stock: number;
  description: string; sizes: string[]; sideImage: string; frontImage: string;
  colour: string; badge?: string; hidden?: boolean; rackImage?: string; spotlightImage?: string;
  condition?: 'Like New' | 'Excellent' | 'Good' | 'Vintage Character';
  material?: string; measurements?: string; fitNotes?: string;
};
export const categories: Category[] = [
  { id: 'shirts', title: 'Shirts', countLabel: '01 / 04', note: 'Everyday layers, better stories.' },
  { id: 'outerwear', title: 'Jackets & Outerwear', countLabel: '02 / 04', note: 'The pieces that pull a fit together.' },
  { id: 'pants', title: 'Pants / Trousers', countLabel: '03 / 04', note: 'Good cuts. More wears.' },
  { id: 'accessories', title: 'Accessories', countLabel: '04 / 04', note: 'Small details, big energy.' },
];
const palette = ['#303936','#697568','#8a7660','#27313b','#b7ad9c','#4b4943','#66717a','#77714f'];
const svgData = (svg: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
function art(category: CategoryId, index: number, side: boolean) {
  const fill = palette[index % palette.length], trim = palette[(index + 3) % palette.length], seam = '#eee9dc';
  let body = '';
  if (side) {
    if (category === 'shirts') body = '<path d="M55 74 70 64 85 74 91 105 82 119 81 276Q70 284 59 276L58 119 49 105Z" fill="' + fill + '" stroke="#171b18" stroke-width="3"/><path d="M58 111 71 119 82 111M70 119v157" fill="none" stroke="' + seam + '" stroke-opacity=".4" stroke-width="2"/>';
    else if (category === 'outerwear') body = '<path d="M53 69 70 59 87 69 98 107 86 122 84 281Q70 291 56 281L54 122 42 107Z" fill="' + fill + '" stroke="#171b18" stroke-width="3"/><path d="m60 69 10 29 10-29M70 98v181" fill="none" stroke="' + trim + '" stroke-width="4"/>';
    else if (category === 'pants') body = '<path d="M55 67h30l-3 86-3 133H64l-3-120-4 120H44l6-133Z" fill="' + fill + '" stroke="#171b18" stroke-width="3"/><path d="M55 80h26M61 153l4 132" fill="none" stroke="' + seam + '" stroke-opacity=".4" stroke-width="2"/>';
    else body = '<path d="M48 143h45l-4 119H52Z" fill="' + fill + '" stroke="#171b18" stroke-width="3"/><path d="M54 143q15-49 31 0M55 173h31" fill="none" stroke="' + trim + '" stroke-width="4"/>';
    return svgData('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 330"><defs><linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="5"/></filter></defs><path d="M70 20c0-12 15-12 15 0v5" fill="none" stroke="#151815" stroke-width="4" stroke-linecap="round"/><path d="M70 26 24 59 70 76 116 59Z" fill="none" stroke="#1a1d19" stroke-width="5" stroke-linejoin="round"/><path d="M70 75v7" stroke="#1a1d19" stroke-width="4"/>' + body + '<path d="M70 65v225" stroke="url(#edge)" stroke-width="3" opacity=".65"/><ellipse cx="72" cy="300" rx="30" ry="7" fill="#000" opacity=".16" filter="url(#shadow)"/></svg>');
  }
  if (category === 'shirts') body = '<path d="M137 92 171 64 189 77 210 77 229 64 263 92 303 151 272 173 251 145 251 337 149 337 149 145 128 173 97 151Z" fill="' + fill + '" stroke="#181c19" stroke-width="4" stroke-linejoin="round"/><path d="m171 64 19 28 20-15 19-13-14-21h-31Z" fill="' + trim + '" stroke="#181c19" stroke-width="3"/><path d="M190 91v246M210 91v246" stroke="' + seam + '" stroke-opacity=".42" stroke-width="2"/><path d="M149 177h34v49h-34" fill="none" stroke="' + seam + '" stroke-opacity=".48" stroke-width="3"/><path d="M202 111v8m0 22v8m0 22v8m0 22v8m0 22v8" stroke="' + seam + '" stroke-width="3" stroke-linecap="round"/>';
  else if (category === 'outerwear') body = '<path d="M139 91 171 57 190 72 210 72 229 57 261 91 307 153 274 178 250 145 250 340 150 340 150 145 126 178 93 153Z" fill="' + fill + '" stroke="#171b18" stroke-width="5" stroke-linejoin="round"/><path d="m171 57 19 33 20-18 19-15-15-23h-28Z" fill="' + trim + '" stroke="#171b18" stroke-width="3"/><path d="m190 90 20 25 20-25-10 250h-20Z" fill="' + trim + '" fill-opacity=".42" stroke="' + seam + '" stroke-opacity=".55" stroke-width="2"/><path d="M151 222h35v42h-35m64-42h35v42h-35" fill="none" stroke="' + seam + '" stroke-opacity=".58" stroke-width="3"/><path d="M210 116v215" stroke="' + seam + '" stroke-width="2" stroke-opacity=".6"/>';
  else if (category === 'pants') body = '<path d="M142 61h116l17 85-18 190h-56l-8-145-8 145h-56l-18-190Z" fill="' + fill + '" stroke="#171b18" stroke-width="5" stroke-linejoin="round"/><path d="M142 61h116v43H142Z" fill="' + trim + '" stroke="#171b18" stroke-width="3"/><path d="M200 104v92m-12-92 4 92m-52-45h34m43 0h37" stroke="' + seam + '" stroke-opacity=".54" stroke-width="3" fill="none"/><path d="M146 112v53m108-53v53" stroke="#171b18" stroke-width="3" opacity=".7"/>';
  else {
    const v = index % 5;
    if (v === 0) body = '<path d="M126 145q74-70 148 0l-8 28H134Z" fill="' + fill + '" stroke="#171b18" stroke-width="5"/><path d="M144 145q56-36 112 0" fill="none" stroke="' + seam + '" stroke-opacity=".5" stroke-width="3"/><path d="M130 169h140v18H130Z" fill="' + trim + '" stroke="#171b18" stroke-width="3"/>';
    else body = '<path d="M138 136h124l22 177q-84 32-168 0Z" fill="' + fill + '" stroke="#171b18" stroke-width="5"/><path d="M153 136q47-96 94 0" fill="none" stroke="' + trim + '" stroke-width="18"/><path d="M151 175h98M151 284h98M200 158v145" stroke="' + seam + '" stroke-opacity=".48" stroke-width="3"/>';
  }
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><filter id="shadow"><feGaussianBlur stdDeviation="13"/></filter><linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs><ellipse cx="201" cy="353" rx="96" ry="15" fill="#171a17" opacity=".15" filter="url(#shadow)"/>' + body + '<path d="M90 356h220" stroke="#30342e" stroke-opacity=".08" stroke-width="2"/><path d="M100 66h200" stroke="#fff" stroke-opacity=".12"/><path d="M90 45h220v310H90z" fill="url(#cloth)" opacity=".12"/></svg>';
  return svgData(svg);
}
type SeedInput = Omit<Product, 'sideImage' | 'frontImage'> & { artIndex: number };
const items: SeedInput[] = [
  { id:'shirt-01',name:'The Sunday Oxford',category:'shirts',price:14500,stock:4,description:'A relaxed Oxford with a lived-in feel. Clean enough to dress up, laid-back enough for every day.',sizes:['S','M','L','XL'],colour:'Cloud white',badge:'Staff pick',artIndex:0 },
  { id:'shirt-02',name:'Boxy Heavyweight Tee',category:'shirts',price:8500,stock:7,description:'A heavyweight cotton tee with a generous fit and a proper neckline. Your new everyday uniform.',sizes:['S','M','L','XL'],colour:'Charcoal',artIndex:1 },
  { id:'shirt-03',name:'The Blue Hour Shirt',category:'shirts',price:12000,stock:3,description:'Soft blue shirting with a little structure. Looks just as good buttoned up as it does thrown over a tee.',sizes:['M','L','XL'],colour:'Washed blue',artIndex:2 },
  { id:'shirt-04',name:'Archive Stripe Shirt',category:'shirts',price:11000,stock:2,description:'A crisp striped piece sourced for its timeless proportions and easy styling potential.',sizes:['S','M','L'],colour:'Blue / ivory',artIndex:3 },
  { id:'shirt-05',name:'The Everyday Knit Polo',category:'shirts',price:13500,stock:3,description:'A textured polo that sits comfortably between casual and considered. An easy repeat-wear piece.',sizes:['M','L','XL'],colour:'Moss',artIndex:4 },
  { id:'outer-01',name:'After Hours Leather',category:'outerwear',price:28000,stock:2,description:'A character-filled leather-look layer with a strong silhouette. Made for late nights and repeat wears.',sizes:['M','L','XL'],colour:'Espresso',badge:'Rare find',artIndex:5 },
  { id:'outer-02',name:'Weekend Bomber',category:'outerwear',price:24500,stock:3,description:'A versatile bomber with an easy shape and enough room for layering when the evening gets cooler.',sizes:['S','M','L','XL'],colour:'Olive',artIndex:6 },
  { id:'outer-03',name:'The Workwear Jacket',category:'outerwear',price:22000,stock:4,description:'Utility-inspired, uncomplicated and full of texture. One of those pieces that only gets better with time.',sizes:['M','L','XL'],colour:'Stone',artIndex:7 },
  { id:'outer-04',name:'Vintage Denim Layer',category:'outerwear',price:19000,stock:1,description:'A broken-in denim layer with the kind of fade you cannot manufacture. A proper one-off find.',sizes:['L'],colour:'Mid wash',badge:'One of one',artIndex:8 },
  { id:'outer-05',name:'The Utility Overshirt',category:'outerwear',price:20500,stock:2,description:'A substantial overshirt with practical pockets and a relaxed fit for easy layering.',sizes:['M','L','XL'],colour:'Forest',artIndex:9 },
  { id:'pant-01',name:'Straight Leg Denim',category:'pants',price:18000,stock:5,description:'A classic straight-leg profile with a comfortable rise. The no-brainer pair that works with almost anything.',sizes:['28','30','32','34'],colour:'Indigo',artIndex:10 },
  { id:'pant-02',name:'Utility Cargo Trouser',category:'pants',price:16500,stock:3,description:'A relaxed utility cut with functional pockets and a clean drape. Built for movement, styled for the street.',sizes:['30','32','34','36'],colour:'Moss',artIndex:11 },
  { id:'pant-03',name:'Everyday Pleated Trouser',category:'pants',price:17500,stock:2,description:'A smarter relaxed trouser with a soft pleat and a flattering straight line. Dress it up or down.',sizes:['30','32','34'],colour:'Charcoal',artIndex:12 },
  { id:'pant-04',name:'Relaxed Chino',category:'pants',price:13000,stock:4,description:'A straightforward chino in a wearable neutral. Easy on the body and easy to style.',sizes:['28','30','32','34'],colour:'Sand',artIndex:13 },
  { id:'pant-05',name:'Wide Leg Work Trouser',category:'pants',price:17000,stock:2,description:'A roomier cut with a clean line and a little extra movement. Comfortable without losing its shape.',sizes:['30','32','34'],colour:'Deep olive',artIndex:14 },
  { id:'acc-01',name:'Daily Six-Panel Cap',category:'accessories',price:7000,stock:6,description:'A clean six-panel cap with low-key branding and an adjustable back. The finishing touch, sorted.',sizes:['OS'],colour:'Black',artIndex:15 },
  { id:'acc-02',name:'Utility Daypack',category:'accessories',price:15500,stock:3,description:'A practical everyday carry with a simple profile and plenty of room for the essentials.',sizes:['OS'],colour:'Graphite',artIndex:16 },
  { id:'acc-03',name:'Point & Shoot Pouch',category:'accessories',price:9000,stock:2,description:'A compact carry piece for the small things you do not want to leave behind.',sizes:['OS'],colour:'Black',artIndex:17 },
  { id:'acc-04',name:'Everyday Shoulder Bag',category:'accessories',price:12500,stock:4,description:'A versatile shoulder bag with a useful shape and a little vintage attitude.',sizes:['OS'],colour:'Cocoa',artIndex:18 },
  { id:'acc-05',name:'The Weekend Tote',category:'accessories',price:10500,stock:5,description:'A no-fuss carryall with enough room for the everyday essentials and a little more.',sizes:['OS'],colour:'Canvas',artIndex:19 },
];
export const seedProducts: Product[] = items.map(({ artIndex, ...product }) => ({
  ...product, sideImage: art(product.category, artIndex, true), frontImage: art(product.category, artIndex, false), hidden: false,
}));
export const sideAsset = (p: Product) => p.sideImage || p.rackImage || p.frontImage || p.spotlightImage || '';
export const frontAsset = (p: Product) => p.frontImage || p.spotlightImage || p.sideImage || p.rackImage || '';
export const formatPrice = (amount: number) => '₦' + amount.toLocaleString('en-NG');
