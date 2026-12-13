# Desi Chicken Point

A responsive restaurant menu and ordering website built with React, TypeScript, and Vite. Customers can browse the verified menu, manage a cart, enter delivery details, and prepare an order request for WhatsApp.

## Project Overview

The application is a client-side single-page frontend. Its menu is maintained in a typed data module, cart contents persist in the browser, and checkout creates a prefilled WhatsApp message for the business. There is no application backend or online payment flow.

## Key Features

- Four menu category filters backed by a single catalog source.
- Product cards use the original local food images and verified prices.
- Shopping cart with add, remove, increase, and decrease controls.
- Cart persistence using browser LocalStorage.
- Checkout form with required customer name, Indian mobile number, and delivery address validation.
- WhatsApp order request generation with customer and item details.
- Central delivery policy supporting free, fixed, and distance-based modes; the current policy is free delivery.
- About Us copy, business contact information, and a feedback form that prepares a message for WhatsApp.
- Responsive navigation and page layout for mobile, tablet, and desktop widths.

WhatsApp handoff does not confirm an order. Customers must review and send the message in WhatsApp, and the restaurant must respond to confirm the order. Feedback is not stored by a backend; it is only sent if the customer chooses to send its prepared WhatsApp message.

## Screenshots

No application screenshots are currently stored in the repository. To add screenshots later, place captured images in a directory such as `docs/screenshots/` and reference them here with repository-relative Markdown image links.

## Technology Stack

| Technology | Use |
| --- | --- |
| React 19 | UI components and application state |
| TypeScript 7 | Typed application code |
| Vite 8 | Development server and production bundling |
| CSS | Theme, layout, and responsive styling |
| LocalStorage | Cart persistence in the user's browser |
| Node.js built-in test runner | Catalog and checkout utility tests |

Direct npm dependencies are `react` and `react-dom`. Development dependencies are `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`, `typescript`, and `vite`. The test suite uses Node's built-in test modules; no separate test framework is installed.

## Project Architecture

- `src/App.tsx` composes the page sections and selects the active menu category.
- `src/data/menu.ts` is the single source of truth for the four categories and 16 products.
- `src/context/CartContext.tsx` provides cart state, validation, LocalStorage persistence, and totals to the UI.
- `src/config/delivery.ts` owns the delivery policy and order-total calculation.
- `src/utils/checkout.ts` validates checkout details and formats the WhatsApp order request.
- `src/components/` contains reusable page, product, cart, checkout, navigation, feedback, and footer components.
- `src/styles/global.css` contains the visual theme, responsive rules, and component styles.
- `public/images/` contains the local forest, hero, map, and menu images.

## Folder Structure

```text
.
├── public/
│   └── images/                 # Background, hero, map, and product images
├── src/
│   ├── components/
│   │   ├── cart/
│   │   │   ├── Cart.tsx
│   │   │   └── CheckoutForm.tsx
│   │   ├── FeedbackForm.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── ProductCard.tsx
│   ├── config/
│   │   └── delivery.ts
│   ├── context/
│   │   └── CartContext.tsx
│   ├── data/
│   │   └── menu.ts
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   └── checkout.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/
│   ├── catalog.test.mjs
│   └── checkout.test.mjs
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Prerequisites

- Node.js **22.12 or newer**. The locked Vite and React plugin versions declare support for Node `^20.19.0 || >=22.12.0`.
- npm. No npm engine is pinned in `package.json`; the project was inspected with npm 10.9.4.

Node.js 22.12+ also supports the TypeScript type-stripping option used to run the existing `.mjs` tests that import `.ts` utilities.

## Local Installation and Setup

In Windows PowerShell:

```powershell
git clone https://github.com/krsumit8002-byte/Khatirdari-with-Desi-Chicken-Point.git
Set-Location Khatirdari-with-Desi-Chicken-Point
npm install
npm run dev
```

Vite prints the local development URL in the terminal. Open that URL in a browser to view the application.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Runs TypeScript project builds, then creates the Vite production bundle. |
| `npm run preview` | Serves the production build locally for review. Run `npm run build` first. |

`package.json` does not define an `npm test` script. Run the existing tests with:

```powershell
node --disable-warning=ExperimentalWarning --experimental-strip-types --test tests/*.test.mjs
```

## Application Configuration

### Delivery

Edit `src/config/delivery.ts` to change the central delivery policy. The current setting is `{ mode: 'free' }`, so delivery is ₹0. The type also supports a fixed amount and a base-plus-per-kilometre distance mode. Cart and checkout totals use the exported `calculateOrderTotals` function.

### Menu

Edit `src/data/menu.ts` to maintain product names, descriptions, prices, image paths, category IDs, and categories. Product images are referenced from `public/images/`. Descriptions are blank where the live source did not provide one.

### WhatsApp ordering

`src/utils/checkout.ts` defines the business WhatsApp number (`918210124546`) and builds the prefilled order message. Checkout opens the WhatsApp handoff after validating customer details. It does not process payment, send an order in the background, or confirm an order.

## Testing

The tests use Node's built-in `node:test` and `node:assert` modules. They check catalog size and category grouping, local product image references, empty-cart handling, checkout validation, multi-item total/message formatting, and WhatsApp URL generation. Run them using the command in [Available Scripts](#available-scripts).

## Production Build

```powershell
npm run build
```

The build runs `tsc -b` followed by `vite build`. Vite writes the deployable static site to `dist/`. To inspect that build locally, run `npm run preview`.

## Deployment

There is no `netlify.toml` or other repository deployment configuration, and this README does not assert that the repository is deployed. For a Netlify site using the Vite build, the repository root is the base directory, `npm run build` is the build command, and `dist` is the publish directory. These values match the current npm script and Vite output convention; configure them in Netlify when connecting the repository.

## Business Information

- **Business:** Desi Chicken Point
- **Phone and WhatsApp:** +91 8210124546
- **Address:** Knowledge Park 2, Greater Noida
- **Opening hours:** 5 PM–11 PM
- **Delivery:** Free in the current configuration

These details are taken from the current application source and its delivery configuration.

## Future Improvements

Possible future work, not implemented as part of the current frontend:

- Add an application backend if orders or feedback need to be stored centrally.
- Add automated browser-based responsive and end-to-end tests.
- Add real screenshots to `docs/screenshots/` after capturing approved application views.
- Add a formal deployment configuration after the Netlify site settings are confirmed.

## Contributing

1. Create a focused branch for your change.
2. Keep menu edits in `src/data/menu.ts` and delivery edits in `src/config/delivery.ts`.
3. Run the existing tests and `npm run build` before submitting a pull request.
4. Include screenshots for visible UI changes once screenshots are added to the repository.

## License

No license has been specified for this repository. All rights are reserved by default; contact the repository owner before redistributing or reusing the code.
