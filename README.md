# 🍔☕ Brew & Bite Café — Setup Guide

## Quick Start

### 1. Install Node.js
Download and install Node.js (v18 or higher) from:
👉 https://nodejs.org/en/download

### 2. Install Dependencies
Open a terminal in this folder and run:
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Then open: **http://localhost:5173**

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## Project Structure

```
brew-bite-cafe/
├── index.html                    # App entry HTML
├── package.json                  # Dependencies & scripts
├── vite.config.js                # Vite config
├── tailwind.config.js            # Tailwind theme (colors, fonts, animations)
├── postcss.config.js             # PostCSS config
└── src/
    ├── main.jsx                  # React root entry
    ├── App.jsx                   # Router + CartProvider wrapper
    ├── index.css                 # Global styles & Tailwind directives
    ├── context/
    │   └── CartContext.jsx       # Global cart state (useReducer + localStorage)
    ├── data/
    │   └── menuData.js           # All menu items, categories, deals, stores
    ├── components/
    │   ├── Logo.jsx              # Animated SVG café logo
    │   ├── Navbar.jsx            # Sticky responsive nav + mobile hamburger
    │   ├── HeroSection.jsx       # Hero with food photography + CTAs
    │   ├── CategoryBar.jsx       # Scrollable category filter chips
    │   ├── MenuCard.jsx          # Food item card with add-to-cart
    │   ├── PopularMenu.jsx       # "Most Loved Picks" grid
    │   ├── DealsSection.jsx      # Combo deals with order buttons
    │   ├── AboutSection.jsx      # Brand story with image collage
    │   ├── TestimonialCarousel.jsx # Auto-rotating customer reviews
    │   ├── NewsletterSection.jsx # Email signup with validation
    │   ├── CartPanel.jsx         # Slide-in cart with coupon support
    │   └── Footer.jsx            # Multi-column footer
    └── pages/
        ├── HomePage.jsx          # Full landing page (all sections)
        ├── MenuPage.jsx          # Full menu with search, filters, sort
        ├── CheckoutPage.jsx      # Checkout form + payment UI
        └── LocationsPage.jsx     # Store finder with cards
```

---

## Features

| Feature | Details |
|---|---|
| 🎨 Design | Warm brown/orange/cream palette, Nunito + Inter fonts |
| 📱 Responsive | Mobile-first, works on all screen sizes |
| 🛒 Cart | Add/remove/qty, localStorage persistence, coupon codes |
| 🔍 Menu Filter | Search, veg/non-veg toggle, category, sort by price/rating |
| 💳 Checkout | Full form validation, 3 payment methods, success state |
| 📍 Locations | 4 city stores with map links, call buttons |
| ⭐ Reviews | Auto-rotating testimonial carousel |
| 📧 Newsletter | Email validation + success state |
| 🏷️ Deals | Combo offers that add all items to cart at once |
| ✨ Animations | Fade-up, bounce-in, hover effects, cart slide panel |

## Coupon Codes
| Code | Discount |
|---|---|
| `FIRST20` | 20% off (first order) |
| `BREW50` | ₹50 flat off |
| `COFFEE30` | ₹30 flat off |

---

## Tech Stack
- **React 18** + **Vite** (fast HMR dev server)
- **Tailwind CSS 3** (utility-first styling)
- **React Router v6** (client-side routing)
- **Lucide React** (clean icon library)
- **localStorage** (cart persistence)
