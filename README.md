# FinFlow — Finance Dashboard

A modern, production-grade personal finance dashboard built with **Next.js 14**, **TypeScript**, **SCSS Modules**, and **Zustand** state management.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

---

## 📐 Architecture Overview

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root HTML layout + global SCSS
│   ├── page.tsx            # Entry point
│   └── AppShell.tsx        # Client-side shell (theme, routing)
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx     # Navigation, role switcher, theme toggle
│   │   └── Header.tsx      # Top bar with page title and avatar
│   ├── dashboard/
│   │   ├── Dashboard.tsx   # Dashboard page composition
│   │   ├── SummaryCards.tsx# 4 KPI stat cards
│   │   └── Charts.tsx      # Area chart + spending breakdown
│   ├── transactions/
│   │   └── Transactions.tsx# Full table with filters, pagination, CRUD modal
│   └── insights/
│       └── Insights.tsx    # KPIs, monthly comparison, observations
│
├── context/
│   └── store.ts            # Zustand store with localStorage persistence
│
├── data/
│   └── transactions.ts     # 62 mock transactions + category colors
│
├── styles/
│   ├── globals.scss        # CSS variables, reset, base styles, animations
│   ├── _variables.scss     # Design tokens (colors, spacing, fonts, etc.)
│   └── _mixins.scss        # Reusable SCSS mixins
│
├── types/
│   └── index.ts            # TypeScript interfaces
│
└── utils/
    └── index.ts            # Data processing, formatting, export functions
```

---

## ✨ Features

### Dashboard Overview
- **4 Summary Cards**: Total Balance, Total Income, Total Expenses, Savings Rate — each with trend indicator
- **Area Chart**: Monthly income vs expenses over time (Recharts)
- **Spending Breakdown**: Horizontal bar chart of top expense categories with percentages
- **Recent Transactions**: Full transaction list embedded in dashboard

### Transactions Section
- Full sortable table (date, amount, category)
- **Filtering**: by search query, type (income/expense), category, and date range
- **Pagination**: 10 records per page
- **Export**: Download as CSV or JSON
- **Admin CRUD**: Add, edit, and delete transactions (Admin role only)

### Role-Based UI
Switch via the sidebar dropdown:
- **Admin**: Full access — add/edit/delete transactions, all views
- **Viewer**: Read-only — no action buttons, no modals

### Insights Section
- Top spending category with percentage breakdown
- Savings rate with health indicator (healthy / fair / low)
- Average monthly expense
- Month-over-month expense change
- Total transaction count
- Income vs expense ratio
- Monthly comparison table with change indicators
- Smart automated observations tailored to your data

### UX & Design
- **Dark/Light mode** toggle with smooth transitions and localStorage persistence
- **Responsive layout**: Mobile-first, sidebar collapses with overlay on small screens
- **Syne + DM Sans** typography pairing for a premium feel
- **CSS custom properties** enable instant theme switching
- **SCSS Modules** for zero-collision, co-located styles
- **Animations**: staggered card reveals, smooth transitions
- Empty state handling for filtered results
- Accessible focus rings on all interactive elements

### State Management (Zustand)
The store (`src/context/store.ts`) manages:
- `transactions[]` — all transaction data
- `role` — current user role ('admin' | 'viewer')
- `darkMode` — theme preference
- `activeNav` — current page
- `filters` — all filter/sort state

Persisted to localStorage via Zustand's `persist` middleware (transactions, role, darkMode).

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Display font | Syne (800) |
| Body font | DM Sans |
| Mono font | JetBrains Mono |
| Primary accent | #6366f1 (Indigo) |
| Success | #10b981 (Emerald) |
| Danger | #f43f5e (Rose) |
| Warning | #f59e0b (Amber) |
| Border radius | 6px / 10px / 16px / 24px |

All colors are driven by CSS custom properties that swap between dark and light themes via `data-theme` on `<html>`.

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| next 14 | App Router, SSR, file-based routing |
| react 18 | UI framework |
| zustand | Lightweight state management with persistence |
| recharts | Composable charting library |
| date-fns | Date formatting and parsing |
| sass | SCSS compilation |
| clsx | Conditional className utility |

---

## 🧪 Mock Data

The app ships with **62 realistic transactions** spanning Jan–Jun 2024 across 13 categories. Data is seeded on first load and persisted to localStorage. Reset by clearing `finance-dashboard-store` from browser storage.

---

## 📱 Responsive Breakpoints

| Breakpoint | Behavior |
|-----------|---------|
| < 768px | Single column, mobile header, sidebar as overlay |
| 768–1024px | 2-column grids, sidebar hidden |
| 1024px+ | Full sidebar visible, multi-column layout |
| 1280px+ | 4-column stat grid, 3-column insights |
