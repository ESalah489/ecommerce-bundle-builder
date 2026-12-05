# Ecommerce Bundle Builder

A multi-step bundle builder with a live review panel, built with React, Vite and Tailwind CSS.
Shoppers pick cameras, a plan, sensors and accessories, and see their total update in real time.

## Run it

```bash
git clone <repo-url>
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

```text
security-bundle-builder/
├── public/
│   ├── favicon.svg
│   └── 
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── AppProviders.jsx
│   │   └── ErrorBoundary.jsx
│   ├── assets/
│   │   └── fonts/
            ├──Gilroy
            ├──TTNorms
│       └── icons/
│       └── images/
│           ├──products/
│           ├── shapping/
│   
│   ├── features/
│   │   ├── bundle-builder/
│   │   │   ├── components/
│   │   │   │   ├── BundleBuilder.jsx
│   │   │   │   ├── ProductGrid.jsx
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   ├── ProductPrice.jsx
│   │   │   │   └── VariantSelector.jsx
│   │   │   ├── context/
│   │   │   │   └── BundleContext.jsx
│   │   │   ├── data/
│   │   │   │   ├── products.json
│   │   │   │   └── initialBundle.js
│   │   │   ├── hooks/
│   │   │   │   └── useBundle.js
│   │   │   └── utils/
│   │   │       └── bundleHelpers.js
│   │   ├── review/
│   │   │   └── components/
│   │   │       ├── ReviewPanel.jsx
│   │   │       ├── ReviewSection.jsx
│   │   │       ├── ReviewItem.jsx
│   │   │       ├── ShippingInfo.jsx
│   │   │       └── SatisfactionGuarantee.jsx
│   │   └── checkout/
│   │       └── components/
│   │           └── CheckoutButton.jsx
│   ├── shared/
│   │   ├── components/
│   │   │   └── ui/
│   │   │       ├── Accordion.jsx
│   │   │       ├── Button.jsx
│   │   │       ├── HighlightWord.jsx
│   │   │       └── QuantityStepper.jsx
│   │   └── utils/
│   │       └── constants.js
│   ├── services/
│   │   └── storageService.js
│   ├── styles/
│   │   └── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Data

All products come from `src/features/bundle-builder/data/products.json`.

- Each product has `id`, `name`, `description`, `image` and `price`.
- Optional fields: `compareAtPrice`, `discount`, `variants`, `billing` (for plans), `required`, `popular`.
- Each variant has `id`, `name`, `color` and an optional `image`.
- Shipping settings (`cost`, `freeThreshold`) live at the top of the same file.
- The starting selection is defined in `initialBundle`

