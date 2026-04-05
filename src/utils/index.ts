import { Transaction, MonthlyData, CategoryBreakdown, FilterState } from '@/types';
import { format, parseISO, isWithinInterval, startOfMonth, endOfMonth } from 'date-fns';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyFull(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM dd, yyyy');
}

export function getMonthlyData(transactions: Transaction[]): MonthlyData[] {
  const monthMap = new Map<string, { income: number; expenses: number }>();

  transactions.forEach((t) => {
    const month = format(parseISO(t.date), 'MMM yyyy');
    const current = monthMap.get(month) || { income: 0, expenses: 0 };
    if (t.type === 'income') {
      current.income += t.amount;
    } else {
      current.expenses += t.amount;
    }
    monthMap.set(month, current);
  });

  const sorted = Array.from(monthMap.entries()).sort(
    (a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime()
  );

  let runningBalance = 0;
  return sorted.map(([month, data]) => {
    runningBalance += data.income - data.expenses;
    return {
      month,
      income: data.income,
      expenses: data.expenses,
      balance: runningBalance,
    };
  });
}

export function getCategoryBreakdown(transactions: Transaction[]): CategoryBreakdown[] {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);
  const catMap = new Map<string, { amount: number; count: number }>();

  expenses.forEach((t) => {
    const current = catMap.get(t.category) || { amount: 0, count: 0 };
    current.amount += t.amount;
    current.count += 1;
    catMap.set(t.category, current);
  });

  return Array.from(catMap.entries())
    .map(([category, data]) => ({
      category: category as any,
      amount: data.amount,
      count: data.count,
      percentage: total > 0 ? (data.amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getTotals(transactions: Transaction[]) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function applyFilters(transactions: Transaction[], filters: FilterState): Transaction[] {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.merchant.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== 'all') {
    result = result.filter((t) => t.type === filters.type);
  }

  if (filters.category !== 'all') {
    result = result.filter((t) => t.category === filters.category);
  }

  if (filters.dateFrom) {
    result = result.filter((t) => t.date >= filters.dateFrom);
  }

  if (filters.dateTo) {
    result = result.filter((t) => t.date <= filters.dateTo);
  }

  result.sort((a, b) => {
    let cmp = 0;
    if (filters.sortBy === 'date') cmp = a.date.localeCompare(b.date);
    else if (filters.sortBy === 'amount') cmp = a.amount - b.amount;
    else if (filters.sortBy === 'category') cmp = a.category.localeCompare(b.category);
    return filters.sortOrder === 'asc' ? cmp : -cmp;
  });

  return result;
}

export function generateId(): string {
  return `t${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getInsights(transactions: Transaction[]) {
  const breakdown = getCategoryBreakdown(transactions);
  const monthly = getMonthlyData(transactions);
  const { income, expenses, balance } = getTotals(transactions);

  const topCategory = breakdown[0];
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

  const lastTwo = monthly.slice(-2);
  const monthOverMonth =
    lastTwo.length === 2
      ? ((lastTwo[1].expenses - lastTwo[0].expenses) / lastTwo[0].expenses) * 100
      : 0;

  const avgMonthlyExpense =
    monthly.length > 0
      ? monthly.reduce((s, m) => s + m.expenses, 0) / monthly.length
      : 0;

  return {
    topCategory,
    savingsRate,
    monthOverMonth,
    avgMonthlyExpense,
    totalTransactions: transactions.length,
    income,
    expenses,
    balance,
  };
}

export function exportToCSV(transactions: Transaction[]): void {
  const headers = ['Date', 'Description', 'Merchant', 'Category', 'Type', 'Amount'];
  const rows = transactions.map((t) => [
    t.date,
    `"${t.description}"`,
    `"${t.merchant}"`,
    t.category,
    t.type,
    t.amount.toFixed(2),
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportToJSON(transactions: Transaction[]): void {
  const json = JSON.stringify(transactions, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${format(new Date(), 'yyyy-MM-dd')}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
