# thriftwithizzy — Virtual Walk-In Store

An interactive, mobile-first thrift boutique demo built with Next.js 14 App Router, Tailwind CSS, Framer Motion, Lucide React and Zustand persistence.

## Experience

- Cinematic landing screen and industrial loft store overview.
- Four navigable category racks with individual product pieces.
- Product spotlight view with swipe / drag and keyboard arrow navigation.
- Persistent demo bag, quantity controls and mock checkout.
- Simulated order creation with a generated demo order ID and local stock decrement. No live payment provider or charges are connected.
- Demo owner studio at `/admin` with a password gate, multi-image upload, editable product metadata and optional remove.bg integration.
- Zustand `persist` stores collection, bag, orders and stock in localStorage.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Demo admin

Default demo password: `123456`. Set `ADMIN_PASSWORD` in Vercel environment variables to change it. This is a demonstration gate, not production-grade owner authentication.

## Optional background removal

Set `REMOVE_BG_API_KEY` to enable remove.bg in `/api/remove-background`. Without a key, the API route returns the original image as a local demo fallback. Uploaded assets are saved to browser localStorage; they are not uploaded to permanent media storage.

## Production readiness

Replace Zustand localStorage persistence with Supabase or another database and object storage for a multi-user deployment. Checkout is simulation only; no card validation, payment authorisation or charges occur. Seed images use Unsplash URLs. Each product has separate `rackImage` and `spotlightImage` fields so dedicated assets can replace them independently.
