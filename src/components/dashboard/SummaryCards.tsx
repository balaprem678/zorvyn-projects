'use client';

import { useAppStore } from '@/context/store';
import { getTotals } from '@/utils';
import { formatCurrency } from '@/utils';
import styles from './SummaryCards.module.scss';
import clsx from 'clsx';

export default function SummaryCards() {
  const { transactions } = useAppStore();
  const { income, expenses, balance } = getTotals(transactions);
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

  const cards = [
    {
      id: 'balance',
      label: 'Total Balance',
      value: formatCurrency(balance),
      icon: '◈',
      trend: balance >= 0 ? 'up' : 'down',
      trendLabel: balance >= 0 ? '▲ Positive' : '▼ Negative',
      sub: 'Net across all time',
    },
    {
      id: 'income',
      label: 'Total Income',
      value: formatCurrency(income),
      icon: '↑',
      trend: 'up',
      trendLabel: '▲ All time',
      sub: `${transactions.filter((t) => t.type === 'income').length} transactions`,
    },
    {
      id: 'expense',
      label: 'Total Expenses',
      value: formatCurrency(expenses),
      icon: '↓',
      trend: 'down',
      trendLabel: '▼ All time',
      sub: `${transactions.filter((t) => t.type === 'expense').length} transactions`,
    },
    {
      id: 'savings',
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      icon: '❋',
      trend: savingsRate >= 20 ? 'up' : savingsRate >= 10 ? 'neutral' : 'down',
      trendLabel: savingsRate >= 20 ? '▲ Healthy' : savingsRate >= 10 ? '~ Fair' : '▼ Low',
      sub: 'Of total income',
    },
  ];

  return (
    <div className={styles['summary-grid']}>
      {cards.map((card) => (
        <div
          key={card.id}
          className={clsx(styles['stat-card'], styles[`stat-card--${card.id}`])}
        >
          <div className={styles['stat-card__icon']}>
            <div className={clsx(styles['stat-card__emoji'], styles[`stat-card__emoji--${card.id}`])}>
              {card.icon}
            </div>
            <div
              className={clsx(
                styles['stat-card__trend'],
                styles[`stat-card__trend--${card.trend}`]
              )}
            >
              {card.trendLabel}
            </div>
          </div>
          <div className={styles['stat-card__label']}>{card.label}</div>
          <div className={clsx(styles['stat-card__value'], styles[`stat-card__value--${card.id}`])}>
            {card.value}
          </div>
          <div className={styles['stat-card__sub']}>{card.sub}</div>
        </div>
      ))}
    </div>
  );
}
