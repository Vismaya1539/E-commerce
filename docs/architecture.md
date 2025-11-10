# Technical Architecture

## Overview
A simple e‑commerce system with a React frontend and an Express backend. The backend can connect to MongoDB Atlas for persistent product data. The cart state is stored on the client (React Context) for simplicity.

## Components
- Frontend (React + Vite + React Router)
  - Pages: Home, Products, Product Detail, Cart
  - Components: Navbar, ProductCard
  - State: CartContext provides add/remove/update/clear
  - API: `VITE_API_URL` (defaults to http://localhost:4000/api)

- Backend (Node + Express)
  - Routes: `/api/products`, `/api/products/:id`
  - Optional DB: MongoDB via Mongoose
  - Fallback: In‑memory sample data if no DB URI is provided

## Data Model (Product)
```
Product {
  _id: ObjectId | string,
  title: string,
  description: string,
  price: number,
  image: string,
  category: string
}
```

## Sequence (Typical)
1. User opens frontend and navigates to Products
2. Frontend fetches `/api/products`
3. User clicks a product → fetch `/api/products/:id`
4. User adds to cart (client state)
5. User views cart and adjusts quantities

## Configuration
- Backend: `.env` with `MONGODB_URI` and optional `PORT`
- Frontend: `.env` with `VITE_API_URL`

## Build & Run
- Backend: `npm run dev` (nodemon)
- Frontend: `npm run dev` (Vite)

## Future Enhancements
- Persist cart and orders in DB
- Authentication & authorization
- Pagination, search, filters
- Image hosting / CDN
