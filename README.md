# DAPEM

DAPEM is a React + Vite + Tailwind CSS demo app built as a campus food marketplace which is now live at https://dapem-marketplace.netlify.app/. It offers a multi-vendor storefront experience with customer ordering, cart checkout, live order tracking, and a vendor dashboard for inventory and order management.

## Key Features

- Multi-page React app using `react-router-dom` for navigation
- Customer-facing pages: Home, Menu, Vendors, Vendor storefront, Cart/Checkout, Track Order, About
- Vendor-facing pages: Vendor Sign In, Onboarding, Dashboard
- Shared app state via React Context, including:
  - vendor list and menu items
  - cart management
  - persisted orders and cart via `localStorage`
  - order status simulation and live tracking
  - notifications
  - vendor inventory controls and product management
- Utility helper `cn` for class merging with `clsx` and `tailwind-merge`
- Tailwind CSS custom utilities, animations, and styling
- Vite config includes aliasing (`@` → `src`) and single-file output support

## Architecture

- `src/main.tsx`: bootstraps the app with `BrowserRouter` and `AppProvider`
- `src/App.tsx`: defines the global page layout with `Navbar`, `Footer`, and route mappings
- `src/context.tsx`: central app context and business logic, including cart, orders, vendors, notifications, and vendor management
- `src/data.ts`: static vendor and product data model used by the demo app
- `src/components/Layout.tsx`: shared layout components, headers, navigation, and branding
- `src/components/Cards.tsx`: reusable cards, product/vendor previews, notification panel, and page SEO helper

## Pages

- `src/pages/HomePage.tsx`
  - hero presentation
  - featured vendors
  - live vendor queue and marketplace summary
- `src/pages/MenuPage.tsx`
  - item search, category filters, recommended items
  - portion builder side panel
- `src/pages/VendorsPage.tsx`
  - vendor discovery, search, category, sort, and open-now filtering
- `src/pages/VendorStorefront.tsx`
  - vendor-specific menu browsing with category and search filters
- `src/pages/CartPage.tsx`
  - cart review
  - checkout flow with delivery/pickup modes
  - order submission and local persistence
- `src/pages/TrackOrderPage.tsx`
  - tracking code lookup
  - order status timeline with real-time updates
- `src/pages/Dashboard.tsx`
  - vendor order management
  - inventory editing, product creation, order status updates, analytics
- `src/pages/Onboarding.tsx`
  - vendor sign-up simulation and flow
- `src/pages/VendorSignIn.tsx`
  - demo vendor login simulation
- `src/pages/About.tsx`
  - marketing and product pitch content

## Data Model

- `Vendor`
  - `id`, `name`, `tagline`, `description`, `cover`, `logoEmoji`, `cuisine`, `category`, `rating`, `deliveryMin`, `deliveryMax`, `priceRange`, `open`, `hours`, `location`, `products`
- `Product`
  - `id`, `name`, `description`, `price`, `emoji`, `imageUrl`, `category`, `stock`, `popular`
- `CartItem`
  - `productId`, `product`, `vendor`, `qty`
- `Order`
  - `id`, `trackingCode`, `items`, `subtotal`, `deliveryFee`, `total`, `customer`, `status`, `createdAt`, `history`

## Styling

- `src/index.css`: imports Tailwind and defines base styles, custom utilities, and animations
- Tailwind is configured via `@tailwindcss/vite` plugin in `vite.config.ts`

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router DOM 7
- clsx + tailwind-merge
- vite-plugin-singlefile

## Setup & Run

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview build

```bash
npm run preview
```

## Project Structure

- `index.html`
- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `src/`
  - `App.tsx`
  - `main.tsx`
  - `context.tsx`
  - `data.ts`
  - `index.css`
  - `components/`
  - `pages/`
  - `utils/cn.ts`

## Notes

- The app uses demo and static data, but simulates real marketplace behavior through state updates and local persistence.
- Vendor flows are mock/demo experiences with local `vendorId` selection and sample onboarding.
