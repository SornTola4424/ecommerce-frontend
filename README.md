# Ecommerce Frontend

A modern React + Vite ecommerce demo frontend built for static hosting and rich product experiences.

## Features

- Product catalog browsing with category filters and search
- Product detail pages with related items and wishlist support
- Cart with coupon codes, shipping selection, and pricing summary
- Secure checkout flow and order confirmation
- Customer profile with order history and wishlist management
- Responsive Bootstrap styling for polished UI
- Hash-based routing for any static host (GitHub Pages, Netlify, Vercel, AWS S3, Surge)

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Deployment guidance

- The app uses `HashRouter` so routing works without server rewrite rules.
- `vite.config.js` is configured with `base: './'` so assets load from any subdirectory.
- Deploy the `dist/` folder to any static host.

## Notes

- The app stores cart, auth, orders, and wishlist data in localStorage for demo purposes.
- Use `SAVE10` on the cart page to apply a 10% coupon discount.
