# Bloom & Pot — MERN Stack Flowerpot Shop

A clean, beginner-friendly MERN stack e-commerce application for browsing and purchasing handcrafted flowerpots, featuring JWT authentication (via HTTP-only cookies) and a persistent MongoDB shopping cart.

---

## Project Structure

```text
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/              # Route handlers (auth, products, cart)
│   ├── middleware/authMiddleware.js # JWT verification middleware
│   ├── models/                   # Mongoose schemas (User, Product, Cart)
│   ├── routes/                   # Express API routes
│   ├── seed/seedProducts.js      # Seeds 10 sample flowerpots
│   ├── .env.example              # Backend environment template
│   └── server.js                 # Express app entry point
│
└── flowerpotshop/                # React + Vite + Tailwind CSS frontend
    ├── src/
    │   ├── components/           # Navbar, ProductCard, ToastNotification
    │   ├── context/              # AuthContext, CartContext
    │   ├── pages/                # HomePage, LoginPage, RegisterPage, CartPage
    │   ├── services/api.js       # Axios instance (withCredentials: true)
    │   └── App.jsx               # Router & layout
    └── .env.example              # Frontend environment template
```

---

## Setup & Running Locally

### 1. Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (you can copy `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/bloom_and_pot
JWT_SECRET=your_super_secret_jwt_key_change_in_production
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Seed the 10 sample flowerpots into MongoDB:
```bash
npm run seed
```

Start the backend server:
```bash
npm start
```
The API will run at `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal:
```bash
cd flowerpotshop
npm install
npm run dev
```
The React app will run at `http://localhost:5173`.

---

## How Data Travels (React ↔ Express ↔ MongoDB)

### 1. Registration
1. **React (`RegisterPage.jsx`)**: User submits Name, Email, and Password. `AuthContext` sends `POST /api/auth/register` via Axios.
2. **Express (`authController.js`)**: Validates inputs, checks if the email already exists in MongoDB, hashes the password with `bcryptjs`, and saves a new `User` document.
3. **MongoDB**: Stores `{ _id, name, email, password (hashed), createdAt }`.

### 2. Login
1. **React (`LoginPage.jsx`)**: User submits Email and Password. `AuthContext` sends `POST /api/auth/login` with `withCredentials: true`.
2. **Express (`authController.js`)**: Finds the user by email, compares the password with `bcrypt.compare()`, signs a JWT containing `{ userId }`, and sets it in an **HTTP-only cookie** (`token`).
3. **React**: Receives the user profile, updates `AuthContext`, and `CartContext` automatically fetches `GET /api/cart` to restore the user's saved cart.

### 3. Add to Cart
1. **React (`ProductCard.jsx`)**: If not logged in, redirects to `/login`. Otherwise, `CartContext` sends `POST /api/cart/add` with `{ productId, quantity }`.
2. **Express (`authMiddleware.js` + `cartController.js`)**: `authMiddleware` verifies the JWT cookie and attaches `req.userId`. `cartController` validates `productId` against `Product`, finds or creates the user's `Cart` in MongoDB, increments quantity if the product already exists, and saves.
3. **MongoDB (`Carts`)**: Stores `{ userId, items: [{ productId, quantity }] }`. Express populates `items.productId` and returns the updated cart with server-calculated subtotals and total amount.
