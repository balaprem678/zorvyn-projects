'use client';

import { useAppStore } from '@/context/store';
import { getInsights, getMonthlyData, formatCurrency } from '@/utils';
import { CATEGORY_COLORS } from '@/data/transactions';
import styles from './Insights.module.scss';
import clsx from 'clsx';

export default function Insights() {
  const { transactions } = useAppStore();
  const insights = getInsights(transactions);
  const monthly = getMonthlyData(transactions);

  const {
    topCategory,
    savingsRate,
    monthOverMonth,
    avgMonthlyExpense,
    totalTransactions,
    income,
    expenses,
  } = insights;

  const cards = [
    {
      label: 'Top Spending Category',
      value: topCategory?.category ?? 'N/A',
      desc: topCategory
        ? `${formatCurrency(topCategory.amount)} across ${topCategory.count} transactions (${topCategory.percentage.toFixed(1)}% of spend)`
        : 'No expense data yet.',
      icon: '◈',
      iconBg: 'rgba(245,158,11,0.12)',
      color: '#f59e0b',
      tag: topCategory ? `${topCategory.percentage.toFixed(0)}% of expenses` : '',
      bar: topCategory ? topCategory.percentage : 0,
      barColor: CATEGORY_COLORS[topCategory?.category ?? ''] ?? '#f59e0b',
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      desc: savingsRate >= 20
        ? 'Excellent! You\'re saving a healthy portion of your income.'
        : savingsRate >= 10
        ? 'Fair savings rate. Consider reducing discretionary spend.'
        : 'Low savings rate. Review your expense categories.',
      icon: '❋',
      iconBg: savingsRate >= 20 ? 'rgba(16,185,129,0.12)' : savingsRate >= 10 ? 'rgba(245,158,11,0.12)' : 'rgba(244,63,94,0.12)',
      color: savingsRate >= 20 ? '#10b981' : savingsRate >= 10 ? '#f59e0b' : '#f43f5e',
      tag: savingsRate >= 20 ? '✓ Healthy' : savingsRate >= 10 ? '~ Fair' : '! Needs attention',
      bar: Math.min(savingsRate, 100),
      barColor: savingsRate >= 20 ? '#10b981' : savingsRate >= 10 ? '#f59e0b' : '#f43f5e',
    },
    {
      label: 'Avg Monthly Expense',
      value: formatCurrency(avgMonthlyExpense),
      desc: `Based on ${monthly.length} months of data. Keep expenses below your average income to stay on track.`,
      icon: '⇄',
      iconBg: 'rgba(99,102,241,0.12)',
      color: '#6366f1',
      tag: `Over ${monthly.length} months`,
      bar: income > 0 ? (avgMonthlyExpense / (income / Math.max(monthly.length, 1))) * 100 : 0,
      barColor: '#6366f1',
    },
    {
      label: 'Month-over-Month',
      value: isFinite(monthOverMonth) ? `${monthOverMonth > 0 ? '+' : ''}${monthOverMonth.toFixed(1)}%` : 'N/A',
      desc: monthOverMonth > 0
        ? 'Expenses increased vs previous month. Look for areas to cut.'
        : monthOverMonth < 0
        ? 'Great! Your expenses decreased compared to last month.'
        : 'Expenses remained stable month-over-month.',
      icon: monthOverMonth > 5 ? '↑' : monthOverMonth < -5 ? '↓' : '~',
      iconBg: monthOverMonth > 5 ? 'rgba(244,63,94,0.12)' : monthOverMonth < -5 ? 'rgba(16,185,129,0.12)' : 'rgba(100,116,139,0.12)',
      color: monthOverMonth > 5 ? '#f43f5e' : monthOverMonth < -5 ? '#10b981' : '#64748b',
      tag: monthOverMonth > 0 ? 'Expenses up' : monthOverMonth < 0 ? 'Expenses down' : 'Stable',
      bar: Math.min(Math.abs(monthOverMonth), 100),
      barColor: monthOverMonth > 5 ? '#f43f5e' : '#10b981',
    },
    {
      label: 'Total Transactions',
      value: totalTransactions.toString(),
      desc: `${transactions.filter(t => t.type === 'income').length} income and ${transactions.filter(t => t.type === 'expense').length} expense entries recorded.`,
      icon: '≡',
      iconBg: 'rgba(6,182,212,0.12)',
      color: '#06b6d4',
      tag: `${transactions.filter(t => t.type === 'income').length} income · ${transactions.filter(t => t.type === 'expense').length} expense`,
      bar: 0,
      barColor: '#06b6d4',
    },
    {
      label: 'Income vs Expense Ratio',
      value: expenses > 0 ? `${(income / expenses).toFixed(2)}x` : '∞',
      desc: income > expenses
        ? `You earn ${((income / expenses) * 100 - 100).toFixed(0)}% more than you spend. Great financial health!`
        : 'Spending exceeds income. Consider reviewing your budget.',
      icon: '÷',
      iconBg: income >= expenses ? 'rgba(16,185,129,0.12)' : 'rgba(244,63,94,0.12)',
      color: income >= expenses ? '#10b981' : '#f43f5e',
      tag: income >= expenses ? 'Income > Expense' : 'Expense > Income',
      bar: expenses > 0 ? Math.min((income / expenses) * 50, 100) : 100,
      barColor: income >= expenses ? '#10b981' : '#f43f5e',
    },
  ];

  // Build smart observations
  const observations = [];
  if (topCategory) {
    observations.push(`📌 "${topCategory.category}" is your largest expense category at ${topCategory.percentage.toFixed(0)}% of total spending (${formatCurrency(topCategory.amount)}).`);
  }
  if (savingsRate < 10) {
    observations.push(`⚠️ Your savings rate of ${savingsRate.toFixed(1)}% is below the recommended 20%. Consider reviewing discretionary expenses.`);
  } else if (savingsRate >= 30) {
    observations.push(`🎉 Excellent savings discipline! You're saving ${savingsRate.toFixed(1)}% of income — well above the 20% benchmark.`);
  }
  if (monthOverMonth > 15) {
    observations.push(`📈 Expenses jumped ${monthOverMonth.toFixed(1)}% last month. Review one-time or irregular purchases.`);
  } else if (monthOverMonth < -10) {
    observations.push(`📉 Spending dropped ${Math.abs(monthOverMonth).toFixed(1)}% vs the prior month — great budgeting discipline!`);
  }
  const housingTx = transactions.filter(t => t.category === 'Housing' && t.type === 'expense');
  const housingTotal = housingTx.reduce((s, t) => s + t.amount, 0);
  const housingPct = expenses > 0 ? (housingTotal / expenses) * 100 : 0;
  if (housingPct > 40) {
    observations.push(`🏠 Housing costs represent ${housingPct.toFixed(0)}% of your expenses. Experts recommend keeping housing under 30%.`);
  }
  if (income >= expenses * 1.5) {
    observations.push(`💡 You have a strong income-to-expense ratio of ${(income / expenses).toFixed(2)}x. Consider investing the surplus for long-term growth.`);
  }
  if (observations.length < 3) {
    observations.push(`📊 You have ${totalTransactions} transactions across ${monthly.length} months. Keep tracking for more personalized insights.`);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* KPI Cards */}
      <div className={styles['insights-grid']}>
        {cards.map((card, i) => (
          <div key={i} className={styles['insight-card']}>
            <div className={styles['insight-card__header']}>
              <div className={styles['insight-card__label']}>{card.label}</div>
              <div className={styles['insight-card__icon']} style={{ background: card.iconBg, color: card.color }}>
                {card.icon}
              </div>
            </div>
            <div className={styles['insight-card__value']} style={{ color: card.color }}>
              {card.value}
            </div>
            <div className={styles['insight-card__desc']}>{card.desc}</div>
            {card.bar > 0 && (
              <div className={styles['insight-card__bar']}>
                <div
                  className={styles['insight-card__bar-fill']}
                  style={{ width: `${Math.min(card.bar, 100)}%`, background: card.barColor }}
                />
              </div>
            )}
            {card.tag && (
              <div className={styles['insight-card__tag']}>{card.tag}</div>
            )}
          </div>
        ))}
      </div>

      {/* Monthly Comparison */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        <div className={styles['monthly-card']}>
          <div className={styles['monthly-card__header']}>
            <div>
              <div className={styles['monthly-card__title']}>Monthly Comparison</div>
              <div className={styles['monthly-card__sub']}>Income, expenses and balance by month</div>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className={styles['monthly-table']}>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Income</th>
                  <th>Expenses</th>
                  <th>Net Balance</th>
                  <th>Expense Change</th>
                </tr>
              </thead>
              <tbody>
                {monthly.map((m, i) => {
                  const prev = monthly[i - 1];
                  const change = prev && prev.expenses > 0
                    ? ((m.expenses - prev.expenses) / prev.expenses) * 100
                    : null;
                  return (
                    <tr key={m.month}>
                      <td><span className={styles['month-name']}>{m.month}</span></td>
                      <td><span className={styles['income-val']}>+{formatCurrency(m.income)}</span></td>
                      <td><span className={styles['expense-val']}>-{formatCurrency(m.expenses)}</span></td>
                      <td>
                        <span className={clsx(styles['balance-val'], m.balance >= 0 ? styles.pos : styles.neg)}>
                          {m.balance >= 0 ? '+' : ''}{formatCurrency(m.balance)}
                        </span>
                      </td>
                      <td>
                        {change !== null ? (
                          <span className={clsx(styles['change-badge'], change > 0 ? styles.up : styles.down)}>
                            {change > 0 ? '▲' : '▼'} {Math.abs(change).toFixed(1)}%
                          </span>
                        ) : (
                          <span className={clsx(styles['change-badge'], styles.neutral)}>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Smart Observations */}
        <div className={styles['observations-card']}>
          <div className={styles['observations-card__title']}>Smart Observations</div>
          <div className={styles['obs-list']}>
            {observations.map((obs, i) => (
              <div key={i} className={styles['obs-item']}>
                <div className={styles['obs-item__emoji']}>{obs.split(' ')[0]}</div>
                <div>{obs.substring(obs.indexOf(' ') + 1)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
