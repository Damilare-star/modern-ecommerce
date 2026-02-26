# Modern E-Commerce Website

A complete, modern, full-featured e-commerce website built with React, Vite, Tailwind CSS, and 3D animations.

## Features

- **Full Navigation System**: React Router with proper linking throughout
- **Product Catalog**: 12 sample products with filtering, search, and sorting
- **Shopping Cart**: Add/remove items, quantity management, localStorage persistence
- **Checkout Flow**: Form validation, payment method selection, order confirmation
- **Dashboard**: Sales analytics, order management, performance metrics
- **3D Background**: Animated floating spheres using Three.js
- **Responsive Design**: Mobile-first approach, works on all devices
- **Dark Theme**: Modern glassmorphism UI with gradient accents
- **Wishlist**: Save favorite products
- **Animations**: Smooth transitions with Framer Motion

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- Three.js (@react-three/fiber, @react-three/drei)
- Lucide React (icons)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── CartItem.jsx
│   └── ThreeBackground.jsx
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Dashboard.jsx
│   └── NotFound.jsx
├── context/
│   └── CartContext.jsx
├── data/
│   └── products.js
├── App.jsx
├── main.jsx
└── index.css
```

## Features Breakdown

### Navigation
- Logo → Home
- Shop → Products page
- Cart icon → Cart page (with item count badge)
- Dashboard → Analytics dashboard
- Mobile hamburger menu

### Product System
- 12 products across multiple categories
- Product cards with images, ratings, prices
- Product detail pages with full information
- Related products section

### Cart System
- Add to cart from product cards or detail pages
- Increase/decrease quantity
- Remove items
- Real-time total calculation
- Persistent storage (localStorage)
- Cart count in navbar

### Checkout
- Form validation (name, email, address, city, ZIP)
- Payment method selection (Credit Card, PayPal, Bank Transfer)
- Order summary with tax calculation
- Success confirmation screen
- Auto-redirect after order placement

### Dashboard
- Total sales, products, orders statistics
- Sales chart (6-month overview)
- Recent orders table with status
- Quick stats cards
- Animated data visualization

### UI/UX
- Glassmorphism cards
- Gradient buttons
- Hover animations
- Smooth page transitions
- Loading states
- Skeleton screens
- Responsive grid layouts
- Sticky navigation

### 3D Background
- Animated floating spheres
- Auto-rotating camera
- Ambient and directional lighting
- Performance optimized
- Subtle and non-distracting

## Performance Optimizations

- Lazy loading for all pages
- Optimized images from Unsplash
- Efficient state management
- Memoized filtered products
- Suspense boundaries

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
