# FinTrack — Personal Finance Dashboard

A simple finance dashboard to track income, expenses, and spending patterns.

Built with React, Vite, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Features

- **Dashboard** — summary cards, monthly cash flow chart, spending breakdown, recent transactions
- **Transactions** — full list with search, filter by type/category/month, sort by any column, export to CSV
- **Insights** — top spending category, savings rate, monthly comparison chart, category breakdown with bars, smart observations
- **Role-based UI** — Admin can add/edit/delete, Viewer is read-only (toggle in sidebar)
- **Dark mode** — toggle in sidebar, saved to localStorage
- **Data persistence** — transactions saved to localStorage

## Project Structure

```
src/
├── components/
│   ├── layout/Sidebar.jsx
│   ├── dashboard/
│   │   ├── SummaryCards.jsx
│   │   ├── BalanceTrend.jsx
│   │   ├── SpendingBreakdown.jsx
│   │   └── RecentTransactions.jsx
│   ├── transactions/
│   │   ├── TransactionTable.jsx
│   │   ├── TransactionFilters.jsx
│   │   └── TransactionModal.jsx
│   └── insights/InsightsPage.jsx
├── context/AppContext.jsx    (state management with useReducer)
├── data/transactions.js      (mock data + category config)
├── pages/
│   ├── Dashboard.jsx
│   └── TransactionsPage.jsx
└── utils/finance.js          (helper functions)
```

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Recharts (charts)
- Lucide React (icons)
- localStorage (persistence)

## State Management

All state lives in a single `useReducer` inside `AppContext`. State includes transactions, current page, role, filters, sort, and modal state. No external state library needed.
