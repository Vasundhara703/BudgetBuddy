# BudgetBuddy — Personal Expense Tracker

BudgetBuddy is a small, single-user expense tracker for recording everyday spending and seeing where money goes. Add expenses, review monthly totals, and find transactions with search and category filters. Amounts are displayed in Indian rupees (INR).

**Live demo:** [Open BudgetBuddy](https://budgetbuddy-black-nine.vercel.app/)

## Features

- Add an expense with a title, amount, category, date, and optional note.
- View monthly spending totals, expense counts, and the top category in the current view.
- Browse months and filter transactions by category or title search.
- Review expenses grouped by date and delete entries.
- Get form and API validation feedback, loading states, and database error messages.
- Enjoy a responsive beige-and-pink interface with a Framer Motion teddy-and-balloons illustration.

## Technologies

- **MongoDB Atlas / MongoDB** — persistent expense storage.
- **Express.js** — REST API and input validation.
- **React** — interactive user interface.
- **Node.js** — server runtime.
- **Mongoose** — MongoDB models and validation.
- **Vite** — frontend development server and production build.
- **Framer Motion** — floating teddy bear and balloon animation, with reduced-motion support.

## Architecture

```mermaid
flowchart LR
  UI[React app<br/>client/src] -->|/api requests| Vite[Vite dev proxy]
  Vite -->|port 5002| API[Express API<br/>server/index.js]
  API --> Routes[Expense routes and validation]
  Routes --> Model[Mongoose Expense model]
  Model --> DB[(MongoDB)]
```

The frontend calls `/api/expenses` for listing, adding, and deleting expenses. During development Vite proxies API requests to Express on port 5002. Express validates input and uses the Mongoose model to read and write the `expenses` collection in the `personal-expense-tracker` database.

## Setup and installation

Requirements: Node.js 18+ and an available MongoDB database. A MongoDB Atlas cluster works; for Atlas, add your current IP to **Network Access** and create a database user with read/write access.

Clone the repository and install the packages:

```sh
git clone https://github.com/Vasundhara703/BudgetBuddy.git
cd BudgetBuddy
npm install
cp .env.example .env
```

Edit `.env` and set the Atlas URI. Keep this file private; it is ignored by Git. Replace the placeholders with your database user, password, and cluster host:

```env
PORT=5002
MONGODB_URI=mongodb+srv://<db_user>:<url_encoded_password>@<cluster-host>/personal-expense-tracker?retryWrites=true&w=majority&authSource=admin
```

For a local MongoDB server, use:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/personal-expense-tracker
```

## Run the application

From the project folder, start the API and frontend together:

```sh
npm run dev
```

Open the **Local** URL printed by Vite (usually `http://localhost:5173`). The API runs at `http://localhost:5002`; `GET /api/health` reports whether MongoDB is connected. If a port is already occupied, stop the other BudgetBuddy dev server before starting another copy.

To make a production frontend build:

```sh
npm run build
```

## Deploy on Vercel

This repository is configured for Vercel to build the Vite frontend into `public/` and route `/api/*` requests to the Express app in `api/[...path].js`. Push the latest changes to GitHub before importing the repository into Vercel.

1. In Vercel, choose **Add New → Project** and import the `BudgetBuddy` GitHub repository. Set the Root Directory to the repository root.
2. Use the **Vite** framework preset, build command `npm run build`, and output directory `public`. These values are also in `vercel.json`; the API function is detected from the root `api/` directory.
3. In the Vercel project’s **Settings → Environment Variables**, add `MONGODB_URI` with your Atlas connection string for Production (and Preview if you need preview deployments). Do not add the URI to GitHub or `VITE_` variables.
4. Deploy, then check `<your-vercel-domain>/api/health` for `{"status":"ok","database":"connected"}`. Open the deployment’s root URL to use the app.

Atlas must allow network connections from the Vercel function. Vercel’s default function egress uses changing IPs; stable egress IPs are a separate Vercel networking feature. Atlas warns that `0.0.0.0/0` allows connections from anywhere. This app also has no sign-in, so anyone who can access the public deployment can view, add, and delete its expenses. Use only dummy/demo data unless you add authentication and configure database networking for your Vercel plan.

## Short demo

1. Start BudgetBuddy and open the Vite **Local** URL.
2. Select **Add an expense** and enter an example such as “Groceries”, `850`, category `Food`, and today’s date.
3. Save it. The monthly total and transaction list update with the new expense.
4. Search for “Groceries” or choose **Food** to filter the list; use the month arrows to browse another month.
5. Use the × button on the transaction to delete it.

## API

- `GET /api/health` — reports API status and MongoDB connection state.
- `GET /api/expenses?month=YYYY-MM&category=Food&search=coffee`
- `POST /api/expenses` with JSON such as `{ "title": "Coffee", "amount": 180, "category": "Food", "date": "2026-12-11", "note": "" }`
- `DELETE /api/expenses/:id`

## Code0 development activities

Code0 (VS Code extension `frigga.code0`) with OpenRouter was used to understand and review the project. Its suggestions were checked against the source before making changes.

1. **API validation and schema review:** Asked Code0 to inspect the expense route and Mongoose model. It flagged that the API had no upper bound for amounts. I independently confirmed that only a positive minimum was enforced. **Outcome:** added a 1,000,000 maximum to the API, Mongoose model, and form.
2. **Query-filter edge cases:** Asked Code0 to review month, category, and search parameters. It flagged impossible month values. I verified that an input such as `2026-99` had previously been silently ignored, and confirmed the client, route, and model category lists match. **Outcome:** invalid month values now return HTTP 400. I checked its suggested UTC boundary concern against the app’s UTC date storage and kept the existing range logic.
3. **Frontend request and error handling:** Asked Code0 for a concise review of the React request flow. It highlighted date and error-handling edge cases. I verified that malformed calendar dates are rejected by the API and that API messages appear in the form. I also independently identified the risk of out-of-order search responses. **Outcome:** added strict date validation and a request sequence guard. I confirmed that an empty search correctly means no search filter and that a 404 for a missing delete is intentional.

## Verification and limitations

- `npm run build` — passed after the UI and Framer Motion changes.
- Node syntax checks for the Express server, route, and Mongoose model — passed.
- Mongoose validation checks — passed for a valid expense and rejection of invalid title, amount, and category values.
- Expense route handler checks — passed for invalid month/date/amount rejection and a valid filtered list query.
- The automated checks above do not constitute a full MongoDB-backed end-to-end test. Confirm create/list/delete against your Atlas cluster before submission.
- This demo has no sign-in or per-user separation. It is intended for one local user; it has no edit flow, budgets, recurring expenses, or export. The monthly query is capped at 500 records.
