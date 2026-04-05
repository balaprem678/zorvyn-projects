export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Food & Dining'
  | 'Housing'
  | 'Transport'
  | 'Healthcare'
  | 'Entertainment'
  | 'Shopping'
  | 'Utilities'
  | 'Travel'
  | 'Education'
  | 'Other';

export type Role = 'viewer' | 'admin';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
  merchant: string;
}

export interface FilterState {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
  dateFrom: string;
  dateTo: string;
  sortBy: 'date' | 'amount' | 'category';
  sortOrder: 'asc' | 'desc';
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percentage: number;
  count: number;
}
