# Build Your Own E‑Commerce Website

This project contains a minimal full‑stack e‑commerce scaffold with a React frontend and an Express backend, with optional MongoDB Atlas integration.

## Structure

- frontend/ — React + Vite + React Router UI
- backend/ — Node.js + Express API (MongoDB optional)
- docs/ — Technical architecture documentation
- prompts/ — Prompts used to generate docs and codebase

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn or pnpm
- (Optional) A MongoDB Atlas connection string

### Backend
```bash
cd backend
npm install
# copy env example and set your values
cp .env.example .env
npm run dev
```
The backend defaults to PORT=4000. If `MONGODB_URI` is not set, it will use in‑memory data for products.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the URL shown by Vite (typically http://localhost:5173). The frontend expects the API at `http://localhost:4000/api` by default. You can override with `VITE_API_URL` in `frontend/.env`.

## Notes
- The cart is handled with React Context on the client side for simplicity.
- Product data can come from MongoDB if configured. Without MongoDB, the backend serves sample data from memory.

## Next Steps
- Secure routes and add auth
- Add checkout & payment integration
- Persist carts in DB and implement orders
