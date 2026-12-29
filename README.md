# SmartService — Online Service Booking Marketplace (Beta 0.1)

A production-oriented MERN + TypeScript marketplace for discovering, booking, and paying for verified home and commercial services across India (INR ₹).

## Project Structure

- `frontend/` — React 18 + TypeScript + Vite + Tailwind CSS + Zustand + React Hook Form + Zod + Framer Motion
- `backend/` — Node.js + Express + TypeScript + MongoDB (Mongoose) + JWT + bcryptjs + Zod + Razorpay + Vitest + Supertest

## Local Setup

### 1. Backend
```bash
cd backend
cp .env.example .env   # Configure MONGODB_URI and JWT_SECRET
npm install
npm run seed           # Seeds demo Admin, Customer, Providers & 8 Indian Services
npm run dev            # Starts API on http://localhost:5000
```

Demo Accounts (Password: `Password@123`):
- Admin: `admin@smartservice.in`
- Customer: `customer@smartservice.in`
- Provider: `rajesh.ac@smartservice.in`

### 2. Frontend
```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev            # Starts Vite on http://localhost:5173
```

## Testing

```bash
cd backend
npm test               # Runs Vitest + Supertest integration tests with in-memory MongoDB
```

## Cloud Deployment (Cloudflare Pages + Render + MongoDB Atlas)

1. **MongoDB Atlas**: Create a free M0 cluster, whitelist Render egress IPs (or `0.0.0.0/0` with strong DB credentials), and copy the `MONGODB_URI`.
2. **Render Web Service (`backend/`)**:
   - Root Directory: `backend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Env Vars: `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN=https://<your-pages-domain>.pages.dev`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`.
3. **Cloudflare Pages (`frontend/`)**:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Build Output Directory: `dist`
   - Env Vars: `VITE_API_URL=https://<your-render-service>.onrender.com/api`
   - SPA Routing: Handled via `frontend/public/_redirects` (`/* /index.html 200`).
