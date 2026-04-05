'use client';

import SummaryCards from '@/components/dashboard/SummaryCards';
import { ChartsRow } from '@/components/dashboard/Charts';
import Transactions from '@/components/transactions/Transactions';
import styles from './Dashboard.module.scss';

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <SummaryCards />
      <ChartsRow />

      <div className={styles['dashboard__recent-header']}>
        <div className={styles['dashboard__recent-title']}>Recent Transactions</div>
        <div className={styles['dashboard__recent-sub']}>Latest financial activity</div>
      </div>
      <Transactions />
    </div>
  );
}
