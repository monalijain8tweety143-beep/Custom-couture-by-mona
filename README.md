# Custom Couture by Mona (Phase 1)

## Run
```
npm install
npm run dev
```
Build: `npm run build`. Deploy to Vercel or Netlify: build command `npm run build`, output `dist`, with an SPA rewrite of `/*` to `/index.html`.

## Status
- Luxury brand pass: typography-only logo (tones dark/light/gold, files public/logo-*.svg), CC favicon, 18 fictional sample products (ids cc-001..cc-018 with slug, SKU, stock, featured/new/best flags; supabase/seed.sql loads them into the database for admin editing), product slugs in URLs, search (header and shop page), cart drawer, Instagram section, parallax photography, category banners.
- IMAGES: none are included. Folder layout and exact filenames are in public/images/IMAGE_MANIFEST.txt: branding/, hero/, categories/, products/product-001.webp to product-018.webp (optional extra views product-001-2.webp, -3), about/mona-studio.webp. Missing images show brand-colour placeholders. `npm run check:images` lists what is missing. The Instagram section reuses the first six product photos. The typographic logo is built in code; the PNG logos are only for your own use (email, social).
- Phase 5 done: storefront loads products from Supabase (falls back to sample data if unconfigured, failing or empty), About, Contact, FAQ, Privacy, Terms and Shipping pages (policy text is TEMPLATE text: replace and have it reviewed), GSAP ScrollTrigger split-text and staggered reveals, magnetic CTAs, 3D card tilt, custom cursor ring (desktop pointer only), scroll progress bar, page transitions, animated gradient and floating ring, unique layouts for Clothing (magazine), Accessories (asymmetric) and New Arrivals (clip reveal). Reduced-motion respected. Contact form opens your email app via VITE_CONTACT_EMAIL.
- Not yet verified: nothing has been run in a browser. Run the checklist below, then report errors.
- Phase 4 done: Supabase schema with row-level security (supabase/schema.sql), sign in and registration, My Account, order history, protected admin dashboard (products with image upload, orders and status, categories, coupons, banners, customers). Written but NOT tested against a live Supabase project.
- KNOWN GAP: the storefront still reads the sample catalogue in src/data/products.ts, so admin edits do not appear on the shop yet. Phase 5 switches the storefront to the database.
- Setup: create a Supabase project, run supabase/schema.sql, copy .env.example to .env and fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, deploy both functions in supabase/functions with RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET as secrets, sign up on the site, then run the admin SQL comment at the bottom of schema.sql.
- Phase 3 done: cart (quantity, remove, coupon, shipping), wishlist page, checkout with validation, order confirmation, Razorpay + COD wiring through Supabase Edge Functions in supabase/functions (written, NOT deployed or tested). Orders and payments are disabled until VITE_SUPABASE_* and Razorpay keys are set; nothing is simulated. Tables (products, orders, coupons) arrive in Phase 4.
- Phase 2 done: shop and category pages with filters and sort, product detail page (gallery, zoom, size guide), Quick View, related products. Buy now adds to bag and opens the cart page (still a placeholder until Phase 3).
- Done: brand tokens, wordmark, CC monogram, favicon, loader, announcement bar, glass header, mobile menu, homepage, working bag count and wishlist (saved in localStorage).
- Routed placeholders: all 27 routes exist; only Home is built.
- Pending: shop filters, product page, cart and checkout, Razorpay, Supabase, admin, GSAP effects, Quick View, custom cursor.
- Images: none included. Add public/images/hero.jpg, editorial.jpg, cat-1..6.jpg, p1..p8.jpg. Brand gradients show until then.
- Not connected: payments and database. Product data is sample inventory.

## Test checklist
Open every route; test filters, wishlist, cart quantities, Quick View, mobile menu at 375px, form validation, and that no page scrolls sideways. Check the browser console. Deploy: Vercel or Netlify with build `npm run build`, output `dist`, SPA rewrite `/*` to `/index.html`; set the VITE_ variables in the host's settings.
