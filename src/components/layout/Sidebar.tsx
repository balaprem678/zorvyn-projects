'use client';

import { useAppStore } from '@/context/store';
import { Role } from '@/types';
import styles from './Sidebar.module.scss';
import clsx from 'clsx';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: '⬡' },
      { id: 'insights', label: 'Insights', icon: '◈' },
    ],
  },
  {
    label: 'Management',
    items: [
      { id: 'transactions', label: 'Transactions', icon: '⇄' },
    ],
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const { role, setRole, darkMode, toggleDarkMode, activeNav, setActiveNav } = useAppStore();

  return (
    <>
      {mobileOpen && (
        <div className={styles['sidebar-overlay']} onClick={onClose} />
      )}
      <aside className={clsx(styles.sidebar, { [styles.open]: mobileOpen })}>
        {/* Logo */}
        <div className={styles.sidebar__logo}>
          <div className={styles['sidebar__logo-mark']}>
            <div className={styles['sidebar__logo-icon']}>💎</div>
            <div className={styles['sidebar__logo-text']}>
              <span>Zorvyn</span>
              <span>Analytics</span>
            </div>
          </div>
        </div>

        {/* Role Selector */}
        <div className={styles.sidebar__role}>
          <div className={styles['sidebar__role-label']}>Active Role</div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
          >
            <option value="admin">Administrator</option>
            <option value="viewer">Viewer (Read-only)</option>
          </select>
          <div className={clsx(styles['sidebar__role-badge'], styles[role])}>
            {role === 'admin' ? '✦ Admin Access' : '◉ View Only'}
          </div>
        </div>

        {/* Navigation */}
        <nav className={styles.sidebar__nav}>
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className={styles['sidebar__nav-group']}>
              <div className={styles['sidebar__nav-label']}>{group.label}</div>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  className={clsx(styles['sidebar__nav-item'], {
                    [styles.active]: activeNav === item.id,
                  })}
                  onClick={() => {
                    setActiveNav(item.id);
                    onClose();
                  }}
                >
                  <span className={styles['sidebar__nav-icon']}>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className={styles.sidebar__footer}>
          <button className={styles['theme-toggle']} onClick={toggleDarkMode}>
            <span>{darkMode ? '☀' : '◑'}</span>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
            <span>{darkMode ? 'On' : 'Off'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
