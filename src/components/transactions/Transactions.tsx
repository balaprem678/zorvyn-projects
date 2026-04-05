'use client';

import { useState, useMemo } from 'react';
import { useAppStore } from '@/context/store';
import { applyFilters, formatCurrency, formatDate, generateId, exportToCSV, exportToJSON } from '@/utils';
import { CATEGORY_COLORS, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '@/data/transactions';
import { Transaction, Category, TransactionType } from '@/types';
import styles from './Transactions.module.scss';
import clsx from 'clsx';
import CustomSelect, { SelectOption } from '@/components/ui/CustomSelect';

const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
const PAGE_SIZE = 10;

const TYPE_OPTIONS: SelectOption[] = [
  { value: 'all', label: 'All Types' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

const CATEGORY_OPTIONS: SelectOption[] = [
  { value: 'all', label: 'All Categories' },
  ...INCOME_CATEGORIES.map((c) => ({ value: c, label: c, group: 'Income' })),
  ...EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c, group: 'Expenses' })),
];

const INCOME_TYPE_OPTIONS: SelectOption[] = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

const MODAL_CATEGORY_OPTIONS: SelectOption[] = [
  ...INCOME_CATEGORIES.map((c) => ({ value: c, label: c, group: 'Income' })),
  ...EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c, group: 'Expenses' })),
];

const emptyForm = (): Omit<Transaction, 'id'> => ({
  date: new Date().toISOString().split('T')[0],
  amount: 0,
  category: 'Other',
  type: 'expense',
  description: '',
  merchant: '',
});

export default function Transactions() {
  const { transactions, filters, setFilter, resetFilters, role, addTransaction, updateTransaction, deleteTransaction } = useAppStore();
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Transaction, 'id'>>(emptyForm());

  const filtered = useMemo(() => applyFilters(transactions, filters), [transactions, filters]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const openAdd = () => { setEditId(null); setForm(emptyForm()); setModalOpen(true); };
  const openEdit = (t: Transaction) => { setEditId(t.id); setForm({ date: t.date, amount: t.amount, category: t.category, type: t.type, description: t.description, merchant: t.merchant }); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditId(null); };

  const handleSave = () => {
    if (!form.merchant || !form.amount || !form.date) return;
    if (editId) {
      updateTransaction(editId, form);
    } else {
      addTransaction({ ...form, id: generateId() });
    }
    closeModal();
  };

  const handleSort = (col: 'date' | 'amount' | 'category') => {
    if (filters.sortBy === col) {
      setFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setFilter('sortBy', col);
      setFilter('sortOrder', 'desc');
    }
    setPage(1);
  };

  const sortIcon = (col: string) => {
    if (filters.sortBy !== col) return '⇅';
    return filters.sortOrder === 'asc' ? '↑' : '↓';
  };

  return (
    <div>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles['toolbar__search']}>
          <span className={styles['toolbar__search-icon']}>⌕</span>
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={e => { setFilter('search', e.target.value); setPage(1); }}
          />
        </div>

        <div className={styles['toolbar__filters']}>
          <CustomSelect
            value={filters.type}
            onChange={(v) => { setFilter('type', v); setPage(1); }}
            options={TYPE_OPTIONS}
          />

          <CustomSelect
            value={filters.category}
            onChange={(v) => { setFilter('category', v); setPage(1); }}
            options={CATEGORY_OPTIONS}
          />

          <div className={styles['toolbar__date-inputs']}>
            <input type="date" value={filters.dateFrom} onChange={e => { setFilter('dateFrom', e.target.value); setPage(1); }} />
            <span>→</span>
            <input type="date" value={filters.dateTo} onChange={e => { setFilter('dateTo', e.target.value); setPage(1); }} />
          </div>

          {(filters.search || filters.type !== 'all' || filters.category !== 'all' || filters.dateFrom || filters.dateTo) && (
            <button className={clsx(styles['toolbar__btn'], styles['toolbar__btn--danger'])} onClick={() => { resetFilters(); setPage(1); }}>
              ✕ Clear
            </button>
          )}

          {role === 'admin' && (
            <button className={clsx(styles['toolbar__btn'], styles['toolbar__btn--primary'])} onClick={openAdd}>
              + Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className={styles['tx-table-wrapper']}>
        {/* Stats bar */}
        <div className={styles['tx-stats-bar']}>
          <span><strong>{filtered.length}</strong> transactions</span>
          <div className={styles.sep} />
          <span>Income: <strong style={{ color: '#10b981' }}>{formatCurrency(income)}</strong></span>
          <div className={styles.sep} />
          <span>Expenses: <strong style={{ color: '#f43f5e' }}>{formatCurrency(expenses)}</strong></span>
          <div className={styles.sep} />
          <span>Net: <strong style={{ color: income - expenses >= 0 ? '#10b981' : '#f43f5e' }}>{formatCurrency(income - expenses)}</strong></span>
        </div>

        {/* Scrollable table */}
        <div className={styles['table-scroll']}>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">◈</div>
              <div className="empty-state__title">No transactions found</div>
              <div className="empty-state__desc">Try adjusting your filters or adding a new transaction.</div>
            </div>
          ) : (
            <table className={styles['tx-table']}>
              <thead>
                <tr>
                  <th onClick={() => handleSort('date')}>
                    Date <span className={styles['sort-icon']}>{sortIcon('date')}</span>
                  </th>
                  <th>Merchant / Description</th>
                  <th onClick={() => handleSort('category')}>
                    Category <span className={styles['sort-icon']}>{sortIcon('category')}</span>
                  </th>
                  <th>Type</th>
                  <th onClick={() => handleSort('amount')}>
                    Amount <span className={styles['sort-icon']}>{sortIcon('amount')}</span>
                  </th>
                  {role === 'admin' && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {paginated.map((t, i) => (
                  <tr key={t.id} style={{ animationDelay: `${i * 0.03}s` }}>
                    <td>
                      <div className={styles['tx-date']}>{formatDate(t.date)}</div>
                    </td>
                    <td>
                      <div className={styles['tx-merchant']}>{t.merchant}</div>
                      <div className={styles['tx-desc']}>{t.description}</div>
                    </td>
                    <td>
                      <span className={styles['tx-cat']}>
                        <span
                          className={styles['tx-cat-dot']}
                          style={{ background: CATEGORY_COLORS[t.category] || '#64748b' }}
                        />
                        {t.category}
                      </span>
                    </td>
                    <td>
                      <span className={clsx(styles['tx-type-badge'], styles[`tx-type-badge--${t.type}`])}>
                        {t.type === 'income' ? '↑' : '↓'} {t.type}
                      </span>
                    </td>
                    <td>
                      <span className={clsx(styles['tx-amount'], styles[`tx-amount--${t.type}`])}>
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                      </span>
                    </td>
                    {role === 'admin' && (
                      <td>
                        <div className={styles['tx-actions']}>
                          <button className={styles['action-btn']} onClick={() => openEdit(t)} title="Edit">✎</button>
                          <button className={clsx(styles['action-btn'], styles['action-btn--delete'])} onClick={() => deleteTransaction(t.id)} title="Delete">✕</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {filtered.length > PAGE_SIZE && (
          <div className={styles.pagination}>
            <button className={styles['pagination__btn']} onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  className={clsx(styles['pagination__btn'], { [styles.active]: page === p })}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              );
            })}
            <button className={styles['pagination__btn']} onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
            <span className={styles['pagination__info']}>Page {page} of {totalPages}</span>
          </div>
        )}

        {/* Export bar */}
        <div className={styles['export-bar']}>
          <span>{filtered.length} records</span>
          <button className={styles['toolbar__btn']} onClick={() => exportToCSV(filtered)}>↓ CSV</button>
          <button className={styles['toolbar__btn']} onClick={() => exportToJSON(filtered)}>↓ JSON</button>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className={styles['modal-overlay']} onClick={e => { if (e.target === e.currentTarget) closeModal(); }}>
          <div className={styles.modal}>
            <div className={styles['modal__title']}>
              {editId ? 'Edit Transaction' : 'Add Transaction'}
            </div>
            <div className={styles['modal__grid']}>
              <div className={styles['modal__field']}>
                <label>Merchant</label>
                <input
                  type="text"
                  placeholder="e.g. Amazon"
                  value={form.merchant}
                  onChange={e => setForm(f => ({ ...f, merchant: e.target.value }))}
                />
              </div>
              <div className={styles['modal__field']}>
                <label>Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                />
              </div>
              <div className={clsx(styles['modal__field'], styles.full)}>
                <label>Description</label>
                <input
                  type="text"
                  placeholder="Brief description"
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                />
              </div>
              <div className={styles['modal__field']}>
                <label>Type</label>
                <CustomSelect
                  value={form.type}
                  onChange={(v) => setForm(f => ({ ...f, type: v as TransactionType }))}
                  options={INCOME_TYPE_OPTIONS}
                />
              </div>
              <div className={styles['modal__field']}>
                <label>Amount ($)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount || ''}
                  onChange={e => setForm(f => ({ ...f, amount: parseFloat(e.target.value) || 0 }))}
                />
              </div>
              <div className={clsx(styles['modal__field'], styles.full)}>
                <label>Category</label>
                <CustomSelect
                  value={form.category}
                  onChange={(v) => setForm(f => ({ ...f, category: v as Category }))}
                  options={MODAL_CATEGORY_OPTIONS}
                />
              </div>
            </div>
            <div className={styles['modal__actions']}>
              <button className={styles['toolbar__btn']} onClick={closeModal}>Cancel</button>
              <button
                className={clsx(styles['toolbar__btn'], styles['toolbar__btn--primary'])}
                onClick={handleSave}
                disabled={!form.merchant || !form.amount}
              >
                {editId ? 'Save Changes' : 'Add Transaction'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
