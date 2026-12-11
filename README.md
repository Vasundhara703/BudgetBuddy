# BudgetBuddy — Personal Expense Tracker

A small MERN app for recording everyday expenses, seeing monthly totals, and filtering a transaction history. React + Vite frontend, Express/Node API, and MongoDB through Mongoose.

## Features

- Add expenses with a title, amount, category, date, and optional note.
- Browse monthly totals and a top spending category.
- Search by expense title and filter by category.
- Delete an expense and view a date-grouped activity list.
- API and database errors are surfaced in the interface; inputs are validated in the form and API/model.

## Run locally

Requirements: Node.js 18+ and MongoDB running locally (or set `MONGODB_URI`).

```sh
cd "personal expense tracker"
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173. The API runs at http://localhost:5002; `GET /api/health` reports API and database status. Expenses are stored in the `personal-expense-tracker` database, `expenses` collection. Currency display is Indian rupees (INR), formatted for India.

## API

- `GET /api/expenses?month=YYYY-MM&category=Food&search=coffee`
- `POST /api/expenses` with JSON `{ "title": "Coffee", "amount": 4.5, "category": "Food", "date": "2026-12-11", "note": "" }`
- `DELETE /api/expenses/:id`

Known limitations: no sign-in or per-user separation; this is intended for a local single-user demo. No edit flow, budgets, recurring expenses, or export. The monthly query is capped at 500 records.

## Code0 development activities

Code0 (VS Code extension `frigga.code0`) with OpenRouter was used for these activities:

1. **Validation and schema review:** Asked Code0 to inspect the API route and Mongoose model for concrete validation issues. It read both files and flagged missing upper bounds on expense amounts. I independently checked that amounts were constrained only to values above zero. **Outcome:** added a 1,000,000 maximum to the API, model and form.
2. **Query-filter review:** Asked Code0 to review month, category and search edge cases. It flagged that the month regular expression accepted impossible month numbers. I verified that `2026-99` had been silently ignored and confirmed the category allowlists match and empty search correctly means no search filter. **Outcome:** month values are now strictly validated and invalid ones return HTTP 400. The review also suggested an off-by-one UTC range, which I checked against the app’s UTC date storage and retained as correct.
3. **Frontend request/error review:** Asked Code0 for a concise review of the React request flow. It called out malformed dates reaching the API and generic errors; I verified the API now rejects non-calendar dates and the form displays API messages. I also independently identified out-of-order search responses as a race. **Outcome:** strict date validation and a request sequence guard were added. I confirmed missing-delete 404 behavior is intentional and that category arrays match between client, route and model.

Code0 was used for code understanding and review suggestions. All accepted changes and dismissed findings were independently checked in the project files.

## Verification and limitations

- `npm run build` — passed.
- `node --check` for the Express server, expense route and Mongoose model — passed.
- Mongoose document validation check — passed for a valid expense and rejected invalid title, amount and category cases.
- Expense route handler check — passed for rejected invalid month/date/amount input and a successful month/category/search list query.
- Full API/database workflow could not be exercised in this environment: local `mongod` could not open a network listener under the sandbox, so MongoDB-backed create/list/delete and browser workflows remain to be run on a machine with MongoDB available.
