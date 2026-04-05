'use client';

import { useAppStore } from '@/context/store';
import { format } from 'date-fns';
import styles from './Header.module.scss';

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  insights: 'Insights',
};

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { activeNav, role } = useAppStore();

  return (
    <header className={styles.header}>
      <div className={styles.header__left}>
        <button className={styles.header__hamburger} onClick={onMenuClick}>
          ≡
        </button>
        <h1 className={styles['header__page-title']}>
          {PAGE_TITLES[activeNav] || 'Dashboard'}
        </h1>
      </div>

      <div className={styles.header__right}>
        {/* <span className={styles.header__date}>
          {format(new Date(), 'EEE, MMM dd yyyy')}
        </span> */}
        <div className={styles.header__avatar}>
          {role === 'admin' ? 'A' : 'V'}
        </div>
      </div>
    </header>
  );
}
