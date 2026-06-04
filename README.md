# DAPEM — Multi-Vendor Campus Food Marketplace

Welcome to **DAPEM**, a React + TypeScript web application designed to help campus communities discover food vendors, place orders without friction, and track fulfillment live — while giving each vendor a complete digital storefront and business hub. Built using **Vite**, **React Router**, the **Context API**, and **Tailwind CSS**, DAPEM is tailored for Nigerian university campuses, supporting local vendor types like "buka," "suya spot," and "beverage vendor." The application features a guest-first ordering flow, real-time order tracking, live inventory controls, and a vendor analytics dashboard, all structured with a modular, component-driven architecture for scalability.

## Table of Contents
- [Features](#features)
- [Demo](#demo)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [File Descriptions](#file-descriptions)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Features
- **Discover Vendors**: Browse restaurants, food vendors, snack vendors, and beverage vendors with filters for category, rating, fastest delivery, and "open now."
- **Nigerian-Specific Storefronts**: Supports local vendor categories (e.g., "Buka Bites," "Suya Den") and Naira (₦) pricing for a tailored experience.
- **Guest Checkout (No Account Needed)**: Customers order in seconds and receive a secure tracking code (e.g., `DAP-9X4T-2K8M-7P1Q`) — no registration required.
- **Real-Time Order Tracking**: Live, no-refresh status updates through a 7-step pipeline (Pending → Accepted → Preparing → Ready → Out for Delivery → Delivered → Completed).
- **Live Vendor Traffic**: The home page surfaces open vendors with the lowest active-order traffic and average fulfillment time, updating in real-time.
- **Dynamic Vendor Storefronts**: One reusable template renders any vendor at `/vendor/:id` directly from app state — never hardcoded.
- **Vendor Hub Dashboard**: Manage orders, advance order status, view analytics, and run a full Menu & Inventory editor (add/edit/remove products, set price, stock, description, emoji, and upload product image files).
- **Inventory Automation**: Products with zero stock are automatically hidden from customers; low-stock alerts surface in the dashboard.
- **Multi-Vendor Cart**: A single cart automatically splits items per vendor at checkout, with Delivery, Pickup, and Group Order modes.
- **Context-Driven & Persistent**: Cart, orders, and active vendor persist via `localStorage`, with toast notifications for live feedback.
- **Mobile-First, Touch-Friendly UI**: Responsive Tailwind design optimized for smartphones and slow connections.

## Demo
1. Run the app with `npm run dev`.
2. From the home page, choose **Order Food** (customer) or **For Vendors** (vendor sign in).
3. Browse vendors or open the menu, add items to your cart, and choose **Delivery**, **Pickup**, or **Group Order**.
4. Check out as a guest and receive a secure tracking code, then watch live progress on the **Track** page.
5. Sign in via **Vendor Sign In** to manage orders, edit inventory, and view sales analytics in the **Vendor Hub**.

*Note: Order statuses advance automatically in the demo to simulate real-time fulfillment. Keep the Track tab open to watch updates live.*

## Installation
Follow these steps to set up the project locally:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/yourusername/dapem-marketplace.git
   cd dapem-marketplace
   ```

2. **Use a Supported Node Version (recommended)**:
   ```bash
   node -v   # Node.js 18+ recommended
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Configure Environment (optional)**:
   - DAPEM runs fully on local state out of the box — no API keys required for the demo.
   - To later integrate the planned backend (Firebase), create a `.env` file in the project root:
     ```
     VITE_FIREBASE_API_KEY=your_firebase_key
     VITE_FIREBASE_PROJECT_ID=your_project_id
     VITE_FIREBASE_APP_ID=your_app_id
     ```

## Usage
1. **Launch the Application (Development)**:
   ```bash
   npm run dev
   ```
   This opens the app in your default browser (e.g., `http://localhost:5173`).

2. **Build & Preview (Production)**:
   ```bash
   npm run build
   npm run preview
   ```

3. **As a Customer**:
   - **Discover**: Use the **Vendors** page to filter by category, rating, delivery speed, or open status. Each vendor card boldly shows current order traffic and average fulfillment time.
   - **Order**: Open a storefront or the **Menu**, add items to your cart, then select **Delivery**, **Pickup**, or **Group Order** at checkout.
   - **Checkout**: Enter your name, phone, and (for delivery) address — no account needed — and receive a secure tracking code instantly.
   - **Track**: Paste your tracking code on the **Track** page to watch live status updates with a visual stepper and timeline.

4. **As a Vendor**:
   - **Sign In**: Use **Vendor Sign In** to access the Vendor Hub (vendor-only navigation appears automatically).
   - **Manage Orders**: View incoming orders and advance them through the fulfillment workflow; changes reflect on the customer's track page in real-time.
   - **Menu & Inventory**: Add, edit, or remove products — set name, price, stock, description, emoji, and upload an actual product image.
   - **Analytics**: Review daily/weekly revenue, total orders, average order value, and most-ordered products.

## Project Structure
```
dapem-marketplace/
├── public/                  # Static, web-accessible assets
├── src/
│   ├── components/
│   │   ├── Layout.tsx       # Navbar (context-aware), Footer, PageHeader, Logo
│   │   ├── Cards.tsx        # ProductCard, VendorCard, NotificationPanel, PageSEO
│   ├── pages/
│   │   ├── HomePage.tsx     # Hero, live vendor traffic, featured vendors, stats
│   │   ├── MenuPage.tsx     # Searchable catalog, category filters, portion builder
│   │   ├── VendorsPage.tsx  # Vendor marketplace with filters & sorting
│   │   ├── VendorStorefront.tsx # Dynamic /vendor/:id storefront template
│   │   ├── CartPage.tsx     # Cart, checkout modes, multi-vendor split
│   │   ├── TrackOrderPage.tsx   # Live tracking, stepper, timeline
│   │   ├── Dashboard.tsx    # Vendor Hub: orders, inventory editor, analytics
│   │   ├── VendorSignIn.tsx # Vendor authentication flow
│   │   ├── Onboarding.tsx   # New vendor sign-up wizard
│   │   ├── About.tsx        # About DAPEM
│   ├── context.tsx          # Global state: cart, orders, vendors, notifications
│   ├── data.ts              # Vendor & product data model and seed data
│   ├── App.tsx              # Route definitions and app shell
│   ├── main.tsx             # Entry point (Router + AppProvider)
│   ├── index.css            # Tailwind import, base styles, animations
│   ├── utils/
│   │   ├── cn.ts            # className merge helper
├── index.html               # HTML template & document title
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── README.md                # Project documentation
├── LICENSE                  # MIT License file
```

## File Descriptions
### main.tsx:
- The entry point that mounts the React app, wrapping it with `BrowserRouter` and the global `AppProvider` so routing and shared state are available everywhere.

### App.tsx:
- Defines all routes (home, menu, vendors, dynamic storefronts, cart, track-order, vendor hub, sign in, onboarding, about) and renders the app shell with Navbar, Footer, and the notification panel.

### context.tsx:
- The application's state core. Manages the cart, orders, vendors, and notifications; persists to `localStorage`; simulates real-time order progression; and exposes actions like `addToCart`, `placeOrder`, `updateOrderStatus`, `addProduct`, `updateProduct`, `deleteProduct`, and `setStock`. Also provides the `formatNGN` currency helper.

### data.ts:
- Defines the `Vendor` and `Product` types and the seed marketplace data (vendors, menus, pricing, stock, categories), including Nigerian-specific vendors and dishes.

### components/Layout.tsx:
- Houses the context-aware `Navbar` (showing customer links vs. vendor links based on route), the `Footer`, `Logo`, and the reusable `PageHeader`.

### components/Cards.tsx:
- Reusable presentation components: `ProductCard` (add-to-cart, stock state, image/emoji), `VendorCard` (live order traffic + average fulfillment), `NotificationPanel` (toast feedback), and `PageSEO` (per-page document title/description).

### pages/HomePage.tsx:
- The landing page featuring the hero, live "open and least busy" vendor traffic boxes (emphasizing active orders, vendor name, and average fulfillment time), featured vendors, and a platform stats strip.

### pages/MenuPage.tsx:
- A searchable, filterable product catalog across all vendors with category tabs, recommended chips, and an interactive "Build Your Own Portion" estimator.

### pages/VendorsPage.tsx:
- The vendor marketplace with search, category chips, sorting (top-rated, fastest, lowest price), and an "open now" filter.

### pages/VendorStorefront.tsx:
- A single reusable storefront template that dynamically renders any vendor at `/vendor/:id`, including cover, logo, hours, status, and a filterable menu.

### pages/CartPage.tsx:
- The cart and checkout experience with Delivery/Pickup/Group Order modes, guest details, multi-vendor order splitting, and instant tracking-code generation.

### pages/TrackOrderPage.tsx:
- The live order tracker: enter a code to view a visual status stepper, a real-time timeline, and a full order summary — no refresh required.

### pages/Dashboard.tsx:
- The Vendor Hub with Overview, Orders, Products, and Analytics tabs — including a full Menu & Inventory editor (add/edit/remove products, set price, stock, description, emoji, and upload product images) and revenue charts.

### pages/VendorSignIn.tsx:
- The vendor authentication flow that activates a vendor's hub session and routes to the dashboard.

### pages/Onboarding.tsx:
- A multi-step wizard for new vendors to create a storefront profile.

### pages/About.tsx:
- Explains DAPEM's mission and the customer/vendor value proposition.

## Contributing
We welcome contributions to enhance DAPEM! To contribute:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit changes: `git commit -m "Add your feature"`.
4. Push to the branch: `git push origin feature/your-feature`.
5. Open a pull request with a clear description of your changes.

**Contribution Ideas**:
- Integrate Firebase (Auth, Firestore, Storage, Cloud Functions, Cloud Messaging) to back the in-memory state.
- Add optional customer accounts and saved favourites.
- Add real payment gateway integration (e.g., Paystack/Flutterwave).
- Add map-based delivery tracking and ETA estimation.
- Write unit and integration tests for the context store and key pages.

Please ensure code is well-documented and that `npm run build` passes before opening a PR.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contact
- **Project Maintainers**: [DAPEM Team]
- **GitHub**: [your-org/dapem-marketplace](https://github.com/your-org/dapem-marketplace)
- **Issues**: Report bugs or suggest features via [GitHub Issues](https://github.com/your-org/dapem-marketplace/issues)

**Built with**: React · TypeScript · Vite · React Router · Context API · Tailwind CSS

*Star this repository if you find it useful! 🌟*
