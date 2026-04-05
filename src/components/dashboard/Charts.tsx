'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useAppStore } from '@/context/store';
import { getMonthlyData, getCategoryBreakdown, formatCurrency } from '@/utils';
import { CATEGORY_COLORS } from '@/data/transactions';
import styles from './Charts.module.scss';

// Custom tooltip for the area chart
const AreaTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-3)',
        border: '1px solid var(--border-strong)',
        borderRadius: 10,
        padding: '10px 14px',
        fontSize: '0.8rem',
      }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} style={{ color: entry.color, fontWeight: 600, marginBottom: 2 }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function BalanceTrendChart() {
  const { transactions, darkMode } = useAppStore();
  const data = getMonthlyData(transactions);
  const textColor = darkMode ? '#64748b' : '#94a3b8';
  const gridColor = darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';

  return (
    <div className={styles['chart-card']}>
      <div className={styles['chart-card__header']}>
        <div>
          <div className={styles['chart-card__title']}>Income vs Expenses</div>
          <div className={styles['chart-card__sub']}>Monthly cash flow overview</div>
        </div>
        <div className={styles['chart-card__legend']}>
          {[
            { label: 'Income', color: '#10b981' },
            { label: 'Expenses', color: '#f43f5e' },
          ].map((l) => (
            <div key={l.label} className={styles['chart-card__legend-item']}>
              <div className={styles['chart-card__legend-dot']} style={{ background: l.color }} />
              {l.label}
            </div>
          ))}
        </div>
      </div>
      <div className={styles['chart-card__body']}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: textColor, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              width={40}
            />
            <Tooltip content={<AreaTooltip />} />
            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#colorIncome)"
              dot={{ fill: '#10b981', r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="#f43f5e"
              strokeWidth={2}
              fill="url(#colorExpense)"
              dot={{ fill: '#f43f5e', r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function SpendingBreakdownChart() {
  const { transactions } = useAppStore();
  const breakdown = getCategoryBreakdown(transactions).slice(0, 6);

  return (
    <div className={styles['chart-card']}>
      <div className={styles['chart-card__header']}>
        <div>
          <div className={styles['chart-card__title']}>Spending Breakdown</div>
          <div className={styles['chart-card__sub']}>Top expense categories</div>
        </div>
      </div>
      <div className={styles['spend-list']}>
        {breakdown.map((item) => (
          <div key={item.category} className={styles['spend-item']}>
            <div className={styles['spend-item__header']}>
              <div className={styles['spend-item__left']}>
                <div
                  className={styles['spend-item__dot']}
                  style={{ background: CATEGORY_COLORS[item.category] || '#64748b' }}
                />
                {item.category}
              </div>
              <div className={styles['spend-item__right']}>
                <span className={styles['spend-item__amount']}>
                  {formatCurrency(item.amount)}
                </span>
                <span className={styles['spend-item__pct']}>
                  {item.percentage.toFixed(0)}%
                </span>
              </div>
            </div>
            <div className={styles['spend-item__bar']}>
              <div
                className={styles['spend-item__bar-fill']}
                style={{
                  width: `${item.percentage}%`,
                  background: CATEGORY_COLORS[item.category] || '#64748b',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChartsRow() {
  return (
    <div className={styles['charts-row']}>
      <BalanceTrendChart />
      <SpendingBreakdownChart />
    </div>
  );
}
