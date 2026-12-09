# Spendwise: Expense Tracker (MERN)

Spendwise is a full-stack expense tracker built with the MERN stack. It solves a common everyday problem: people don't know where their money goes. Users can add, edit and delete expenses, filter them by category and date range, and see a running total with a per-category breakdown.

**Demo video:** [paste your Loom/YouTube link here]

## Features
- Create, read, update and delete expenses (title, amount, category, date, optional note)
- Filter by category and date range; totals and breakdown update with the filter
- Server-side validation (Mongoose schema) plus client-side checks with clear error messages
- Consistent JSON error responses (400 invalid input or bad id, 404 not found, 500 unexpected)
- Only known fields are accepted on create/update (prevents mass assignment)
- Aggregation pipeline for category totals
- Automated API tests (Node test runner, Supertest, in-memory MongoDB)

## Technologies used
- **MongoDB** with Mongoose
- **Express.js** (Node.js 18+)
- **React 18** with Vite
- Testing: Node test runner, Supertest, mongodb-memory-server

## Application architecture
```
spendwise/
├── server/
│   ├── src/
│   │   ├── config/db.js                      # MongoDB connection
│   │   ├── models/Expense.js                 # Schema and validation rules
│   │   ├── controllers/expenseController.js  # Business logic
│   │   ├── routes/expenses.js                # Route definitions
│   │   ├── middleware/errorHandler.js        # asyncHandler, 404, error mapping
│   │   ├── app.js                            # Express app (importable for tests)
│   │   └── index.js                          # Entry point
│   └── tests/expenses.test.js
└── client/
    └── src/
        ├── api.js                            # fetch wrapper
        ├── App.jsx                           # state, loading, filters
        └── components/                       # ExpenseForm, ExpenseList, Summary
```
Request flow: React component → `api.js` → Vite proxy → Express route → controller → Mongoose → MongoDB.

### API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses?category=&from=&to=` | List expenses (newest first) |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/expenses/summary` | Total and totals per category |
| GET | `/api/health` | Health check |

## Setup and installation
Prerequisites: Node.js 18+, and MongoDB running locally or a MongoDB Atlas connection string.

```bash
git clone https://github.com/[your-username]/[repo-name].git
cd [repo-name]

# Backend
cd server
cp .env.example .env     # set MONGO_URI if not using local MongoDB
npm install

# Frontend
cd ../client
npm install
```

## Running the application
Open two terminals.

```bash
# Terminal 1: API on http://localhost:5000
cd server
npm run dev

# Terminal 2: client on http://localhost:5173
cd client
npm run dev
```
Then open http://localhost:5173.

### Running tests
```bash
cd server
npm test
```
The tests use an in-memory MongoDB. The first run downloads a MongoDB binary, so it needs internet access.

## Screenshots
| Main view | Validation error |
|---|---|
| ![Main view](docs/main.png) | ![Validation](docs/validation.png) |

| Filtered view | Tests passing |
|---|---|
| ![Filter](docs/filter.png) | ![Tests](docs/tests.png) |

## Testing performed
- **Automated:** create, validation failures, field whitelisting, category filter, update, 404 for unknown id, 400 for malformed id, delete, summary aggregation
- **Manual:** add → edit → filter → delete in the browser; submitted empty and invalid forms; stopped the API to confirm the error banner appears
- **Bugs found and fixed:** [write any real bug you hit and how you fixed it]

## Known limitations
- No authentication; all data is shared
- Single currency (USD formatting); no pagination
- The `to` date filter matches up to midnight UTC of that day, so expenses dated later that day are excluded
- No automated client-side tests

## AI development experience (Code0)
I used the Code0 VS Code extension throughout development to [one or two sentences: e.g. understand the codebase, review code, write tests, debug]. I treated its output as a starting point and checked everything myself before keeping it.

### 1. [Task title, e.g. Understanding the request flow]
- **What I asked:** [your prompt]
- **How Code0 helped:** [what it produced or explained]
- **What I verified independently:** [e.g. traced the code myself, ran the app]
- **Outcome:** [what you kept or changed]

### 2. [Task title, e.g. Reviewing error handling]
- **What I asked:**
- **How Code0 helped:**
- **What I verified independently:**
- **Outcome:**

### 3. [Task title, e.g. Adding a test for the date filter]
- **What I asked:**
- **How Code0 helped:**
- **What I verified independently:**
- **Outcome:**

[Add a 4th and 5th if you have them.]
