# thriftwithizzy — The Endless Wardrobe Rack

A mobile-first thrift boutique demo built with Next.js 14, Framer Motion, Lucide React and Zustand.

## Store experience
- The original landing design and brand message: “Good clothes. Second stories.”
- One continuous horizontal wardrobe rack against a textured concrete wall, with inline sections for Shirts, Jackets & Outerwear, Pants / Trousers, and Accessories.
- Native horizontal touch swipe, desktop click-drag, mouse-wheel and trackpad navigation.
- Tap a garment to open a product modal on desktop or a bottom sheet on mobile. The rack remains mounted underneath, preserving its scroll position.
- Twenty seeded pieces (five per category), each with explicit local sideImage and frontImage SVG garment artwork. No model portraits are used on the rack.
- Bag, quantities, mock checkout, demo order ID and stock decrement. No live payment processing or charges occur.

## Owner studio
Open /admin and use the demo password 123456. Add a product using separate rack-side and front-view uploads, edit inventory stock, hide/restore listings, delete products, or reset demo data.

## Persistence and deployment note
This repository does not contain a remote database or object-storage integration. Its existing Zustand persist store uses browser localStorage; owner-uploaded images are held in that browser's storage. This update preserves that existing data layer rather than replacing it. Shared, multi-device inventory requires a separately configured database and media storage service.

## Run locally
Run npm install, copy .env.example to .env.local, then run npm run dev. Set ADMIN_PASSWORD in Vercel environment variables to change the demo studio password. The password gate is not production-grade owner authentication.
