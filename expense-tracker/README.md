# 💰 Expense Tracker — MERN Stack Application

A full-stack, production-ready expense tracker with a modern finance-app style
dashboard, JWT authentication, charts, search/filter/sort, and dark mode.

**Stack:** React (Vite) + Tailwind CSS · Node.js + Express · MongoDB Atlas (Mongoose)

---

## 1. Project Structure

```
expense-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/       # authController, transactionController, statsController
│   ├── middleware/        # auth (JWT), errorHandler
│   ├── models/            # User, Transaction
│   ├── routes/            # authRoutes, transactionRoutes, statsRoutes
│   ├── utils/             # generateToken, validators, seedData
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/    # Navbar, Sidebar, SummaryCard, TransactionForm/List/Item,
    │   │                  # Charts/, Modal/, Loader/, EmptyState, ProtectedRoute
    │   ├── context/        # AuthContext
    │   ├── hooks/          # useAuth, useDarkMode
    │   ├── pages/          # Login, Register, Dashboard, NotFound, ErrorPage
    │   ├── services/       # api.js, authService, transactionService, statsService
    │   ├── utils/          # categories.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    ├── package.json
    └── .env.example
```

---

## 2. Prerequisites

- Node.js v18+ and npm
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster
  (or a local MongoDB instance)

---

## 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/expense-tracker?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Run the server:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start        # plain node
```

The API will be live at `http://localhost:5000`. Health check: `GET /`.

### Load sample data (optional but recommended)

```bash
npm run seed
```

This creates a demo account and 12 sample transactions:

```
Email:    demo@expensetracker.com
Password: password123
```

---

## 4. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:

```
VITE_API_URL=http://localhost:5000/api
```

Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:5173`, register a new account (or log in with the seeded
demo account above).

---

## 5. API Reference

| Method | Endpoint                    | Description                          | Auth |
|--------|------------------------------|---------------------------------------|------|
| POST   | `/api/auth/register`         | Register a new user                   | No   |
| POST   | `/api/auth/login`            | Log in, returns JWT                   | No   |
| GET    | `/api/auth/me`                | Get current logged-in user            | Yes  |
| GET    | `/api/transactions`          | List transactions (search/filter/sort/paginate via query params) | Yes  |
| GET    | `/api/transactions/:id`      | Get single transaction                | Yes  |
| POST   | `/api/transactions`          | Create transaction                    | Yes  |
| PUT    | `/api/transactions/:id`      | Update transaction                    | Yes  |
| DELETE | `/api/transactions/:id`      | Delete transaction                    | Yes  |
| GET    | `/api/stats`                  | Dashboard statistics & chart data      | Yes  |

`GET /api/transactions` query params: `search`, `type` (`income`/`expense`),
`category`, `startDate`, `endDate`, `sort` (`newest`/`oldest`/`highest`/`lowest`),
`page`, `limit`.

All protected routes require an `Authorization: Bearer <token>` header.

---

## 6. Deployment

### Backend → Render

1. Push this repo to GitHub.
2. On [Render](https://render.com), create a **New Web Service**, connect the repo,
   set the **root directory** to `backend`.
3. Build command: `npm install`
   Start command: `npm start`
4. Add environment variables in Render's dashboard: `MONGO_URI`, `JWT_SECRET`,
   `JWT_EXPIRES_IN`, `CLIENT_URL` (set this to your deployed Vercel URL),
   and `PORT` (Render sets this automatically, you can omit it).
5. Deploy. Note the resulting URL, e.g. `https://expense-tracker-api.onrender.com`.

### Frontend → Vercel

1. On [Vercel](https://vercel.com), import the repo, set the **root directory**
   to `frontend`.
2. Framework preset: **Vite**.
3. Add environment variable `VITE_API_URL` = `https://expense-tracker-api.onrender.com/api`
   (your Render backend URL + `/api`).
4. Deploy. `vercel.json` is already included so client-side routing (React Router)
   works correctly on refresh/direct links.
5. Once deployed, go back to Render and update `CLIENT_URL` to your Vercel URL
   so CORS allows requests from production.

---

## 7. Features Checklist

- JWT authentication (register/login/logout), protected dashboard routes
- Summary cards: balance, income, expenses, savings
- Bar chart (monthly expenses), pie chart (income vs expense), line chart (balance over time)
- Add / edit / delete transactions with confirmation modal
- Search by title, filter by type/category/date range, sort by date/amount
- Pagination on transaction history
- Quick statistics: monthly income/expenses, today's spending, highest expense, average monthly spending
- Toast notifications, skeleton loading states, empty states, 404 & error pages
- Fully responsive (desktop/laptop/tablet/mobile) with a collapsible sidebar
- Dark mode with persisted preference
- Server-side validation (express-validator) + Mongoose schema validation

## 8. Notes

- Passwords are hashed with bcrypt before storage and never returned in API responses.
- `helmet`, `cors`, and centralized error handling are wired up in `server.js`.
- The frontend never stores sensitive data beyond the JWT and non-sensitive user
  profile info in `localStorage`.
