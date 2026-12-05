# Ecommerce Bundle Builder

A multi-step bundle builder with a live review panel, built with React, Vite and Tailwind CSS.
Shoppers pick cameras, a plan, sensors and accessories, and see their total update in real time.

## Run it

```bash
git clone <your-repo-url>
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).



## Features

- 4-step accordion (cameras, plan, sensors, extra protection). Step 1 is open on load.
- Variant selector: every color has its own quantity, and the card stepper edits the selected color.
- Review panel shows one line per variant with a quantity above zero.
- Card steppers and review steppers share the same state, so they always stay in sync.
- Total, savings and shipping recalculate live. Shipping is free above a threshold.
- "Save my system for later" stores the configuration in `localStorage` and restores it on reload.
- Responsive layout for mobile, tablet and desktop.

## Project structure

```
public/
  favicon.svg
  images/products/        cameras, plans, sensors, accessories

src/
  app/
    App.jsx
    AppProviders.jsx
    ErrorBoundary.jsx
  assets/icons/           step icons and shipping icon
  features/
    bundle-builder/
      components/         BundleBuilder, ProductGrid, ProductCard,
                          ProductPrice, VariantSelector
      context/            BundleContext (reducer + provider)
      data/               products.json, initialBundle.js
      hooks/              useBundle
      utils/              bundleHelpers
    review/
      components/         ReviewPanel, ReviewSection, ReviewItem,
                          ShippingInfo, SatisfactionGuarantee
    checkout/
      components/         CheckoutButton
  shared/
    components/
      ui/                 Accordion, QuantityStepper, HighlightWord , Button
    utils/                constants
  services/               storageService (localStorage)
  styles/                 index.css (Tailwind + design tokens)
  main.jsx
```

## Data

All products come from `src/features/bundle-builder/data/products.json`.

- Each product has `id`, `name`, `description`, `image` and `price`.
- Optional fields: `compareAtPrice`, `discount`, `variants`, `billing` (for plans), `required`, `popular`.
- Each variant has `id`, `name`, `color` and an optional `image`.
- Shipping settings (`cost`, `freeThreshold`) live at the top of the same file.
- The starting selection is defined in `initialBundle`

