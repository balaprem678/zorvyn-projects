'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, FilterState, Role, Category, TransactionType } from '@/types';
import { MOCK_TRANSACTIONS } from '@/data/transactions';

interface AppState {
  // Data
  transactions: Transaction[];
  // Role
  role: Role;
  // UI
  darkMode: boolean;
  activeNav: string;
  // Filters
  filters: FilterState;
  // Actions
  setRole: (role: Role) => void;
  toggleDarkMode: () => void;
  setActiveNav: (nav: string) => void;
  addTransaction: (t: Transaction) => void;
  updateTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setFilter: (key: keyof FilterState, value: string) => void;
  resetFilters: () => void;
}

const defaultFilters: FilterState = {
  search: '',
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: MOCK_TRANSACTIONS,
      role: 'admin',
      darkMode: true,
      activeNav: 'dashboard',
      filters: defaultFilters,

      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setActiveNav: (nav) => set({ activeNav: nav }),

      addTransaction: (t) =>
        set((s) => ({ transactions: [t, ...s.transactions] })),

      updateTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () => set({ filters: defaultFilters }),
    }),
    {
      name: 'finance-dashboard-store',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }),
    }
  )
);
