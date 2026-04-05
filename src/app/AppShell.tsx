'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/context/store';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import DashboardPage from '@/components/dashboard/Dashboard';
import Transactions from '@/components/transactions/Transactions';
import Insights from '@/components/insights/Insights';

export default function AppShell() {
  const { darkMode, activeNav } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const renderPage = () => {
    switch (activeNav) {
      case 'dashboard':
        return <DashboardPage />;
      case 'transactions':
        return (
          <div>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                All Transactions
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Manage and filter your financial records
              </p>
            </div>
            <Transactions />
          </div>
        );
      case 'insights':
        return (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Financial Insights
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Analytics and observations from your transaction data
              </p>
            </div>
            <Insights />
          </div>
        );
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className="main-content">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <div className="page-wrapper">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
