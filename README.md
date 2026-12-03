# Sportingo — Full-Stack Sports E-Commerce & Bangalore Venue Booking

**Tagline**: *ALL SPORTS. ONE HOME.*  
**Branding**: Sport Dark (`#07110F`) & Neon Volt Accent (`#B7FF00`)

Sportingo is an integrated sports e-commerce & facility booking platform built with a **Full Native Frontend (HTML5, CSS3, JavaScript)** and an **Express.js REST API Backend**.

---

## 🌟 Architecture Overview

```text
Sportingo/
├── website/              # 🌐 Full Frontend Application
│   ├── index.html        # All 9 views, modals, navbar with API status pill
│   ├── styles.css        # Responsive dark/neon theme styling
│   └── app.js            # Frontend logic, state, and API integration
├── server/               # 📡 Backend REST API Server
│   ├── src/
│   │   ├── controllers/  # Auth, Products, Facilities, Bookings, Orders
│   │   ├── models/       # Mongoose Schemas (User, Product, Facility, etc.)
│   │   ├── routes/       # Express REST API Routes
│   │   ├── utils/        # Zero-config seed data for Bangalore turfs & gear
│   │   └── server.js     # Express server & static file host
│   ├── .env              # Environment configuration
│   └── package.json      # Backend dependencies (Express, Mongoose, etc.)
├── openChrome.js         # Auto-opens website in Google Chrome on launch
├── index.html            # Root landing page (synced with website/)
└── package.json          # Single-command launcher (npm start)
```

---

## ⚡ Core Features Demonstrated

### 1. 🌐 Full Frontend Website (`website/`)
- **Login Landing Gateway**: Opens directly to the **Login & Authentication Page** on `http://localhost:3000`:
  - **Sign In Form**: Pre-filled with demo credentials (`user@sportingo.com` / `password123`) with **"SIGN IN & CONTINUE TO HOME"**.
  - **Continue as Guest**: "Skip Login & Continue to Home →" to explore without signing in.
  - **⚡ Quick Demo Tabs**: 1-click logins for Customer, Turf Owner, and Super Admin.
  - **Create Account**: Seamless registration with immediate transition to Home.
- **Splash Screen**: Animated loading bar with brand mission *"More Than Gear. A Sportier You."*
- **Navbar & Navigation**:
  - Live **Backend REST API Status Indicator** (`🟢 REST APIs: Online`).
  - Search bar with live keyword filtering across gear and turfs.
  - Wishlist counter badge & Shopping Cart slide-out drawer badge.
  - User profile menu with instant role switching and sign out.
- **Shop by Sport & Catalog**:
  - Filter gear by Sport (Football, Cricket, Badminton, Basketball, Running, Swimming).
  - Filter by Brand (Nike, Adidas, Puma, Li-Ning, Kookaburra, Wilson, etc.) or sort by Price/Rating.
  - Interactive product cards with discount badges, price calculation, and 1-click cart/wishlist actions.
- **AI "Find Your Gear" Recommendation Engine**:
  - 3-step interactive selector: Sport selection -> Skill level -> Budget range.
  - Delivers tailored gear recommendations matching user parameters.
- **Exclusive Bangalore Venue Booking**:
  - **100% Bangalore Turfs & Courts**: Indiranagar Football Turf, Koramangala Badminton Arena, HSR Layout Basketball, Whitefield Box Cricket, Jayanagar Clay Tennis Club, JP Nagar Olympic Pool.
  - Interactive date selection & hourly time slot matrix (`06:00` to `22:00`).
  - Generates instant digital **QR Code Pass Vouchers** (`SPTG-XXXXXX`) for turf entry.
- **Cart Drawer & Checkout**:
  - Slide-out drawer with quantity adjusters, subtotal calculation, and free shipping.
  - One-click checkout generating orders with tracking status.
- **Owner & Admin Dashboards**:
  - **Owner Panel**: Bangalore turf booking request tracking, hourly slot metrics, revenue.
  - **Admin Control**: Platform analytics, user accounts count, total order volume.
- **My Orders & My Bookings**:
  - Live history of placed gear orders and active Bangalore turf booking QR vouchers.

---

### 2. 📡 Backend REST APIs (`server/`)
- `GET  /api/health` — API service health check & endpoint index.
- `POST /api/auth/login` — JWT authentication for Customer, Owner, and Admin.
- `POST /api/auth/register` — User registration with role selection.
- `GET  /api/products` — Sports gear items with sport/brand/price filtering.
- `GET  /api/facilities` — Sports venues (filtered by `city=Bangalore`).
- `POST /api/bookings` — Create turf slot reservation and generate pass.
- `POST /api/orders` — Create e-commerce order from cart items.
- `GET  /api/admin/metrics` — Aggregate platform statistics.
- **Embedded Database**: Automatic zero-config fallback to `mongodb-memory-server` if local MongoDB daemon is not running. Automatically seeds initial Bangalore turfs, sports gear, and accounts.

---

## 🚀 How to Run in VS Code Terminal

Open your VS Code terminal in the project root (`c:\fsd\Sportingo`) and run:

```bash
npm start
```

### What Happens Automatically:
1. **Backend REST APIs & Server** start on `http://localhost:5000`.
2. **Frontend Website** is hosted on `http://localhost:3000`.
3. **Google Chrome** automatically opens directly to **`http://localhost:3000`**!
4. The **Login page** greets you first. You can:
   - Click **SIGN IN & CONTINUE TO HOME** (prefilled with demo account `user@sportingo.com`),
   - Click **⚡ Quick Demo** for 1-click Customer, Owner, or Admin access, or
   - Click **Skip Login & Continue to Home** to explore as a guest!
