import { Transaction } from '@/types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  // January 2024
  { id: 't001', date: '2024-01-02', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary', merchant: 'Employer Inc.' },
  { id: 't002', date: '2024-01-05', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent payment', merchant: 'City Apartments' },
  { id: 't003', date: '2024-01-07', amount: 320, category: 'Food & Dining', type: 'expense', description: 'Groceries', merchant: 'Fresh Market' },
  { id: 't004', date: '2024-01-10', amount: 850, category: 'Freelance', type: 'income', description: 'Web design project', merchant: 'Client A' },
  { id: 't005', date: '2024-01-12', amount: 65, category: 'Transport', type: 'expense', description: 'Monthly transit pass', merchant: 'Metro Transit' },
  { id: 't006', date: '2024-01-15', amount: 180, category: 'Entertainment', type: 'expense', description: 'Netflix + Spotify + Games', merchant: 'Various' },
  { id: 't007', date: '2024-01-18', amount: 220, category: 'Shopping', type: 'expense', description: 'Winter clothes', merchant: 'Zara' },
  { id: 't008', date: '2024-01-20', amount: 95, category: 'Utilities', type: 'expense', description: 'Electric & water bill', merchant: 'City Utilities' },
  { id: 't009', date: '2024-01-22', amount: 430, category: 'Investment', type: 'income', description: 'Dividend payout', merchant: 'Vanguard' },
  { id: 't010', date: '2024-01-25', amount: 75, category: 'Healthcare', type: 'expense', description: 'Doctor visit copay', merchant: 'City Clinic' },
  { id: 't011', date: '2024-01-28', amount: 145, category: 'Food & Dining', type: 'expense', description: 'Restaurant outings', merchant: 'Various Restaurants' },

  // February 2024
  { id: 't012', date: '2024-02-01', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary', merchant: 'Employer Inc.' },
  { id: 't013', date: '2024-02-03', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent payment', merchant: 'City Apartments' },
  { id: 't014', date: '2024-02-06', amount: 290, category: 'Food & Dining', type: 'expense', description: 'Groceries & dining', merchant: 'Fresh Market' },
  { id: 't015', date: '2024-02-08', amount: 1200, category: 'Freelance', type: 'income', description: 'App development', merchant: 'Client B' },
  { id: 't016', date: '2024-02-10', amount: 450, category: 'Travel', type: 'expense', description: 'Weekend getaway', merchant: 'Booking.com' },
  { id: 't017', date: '2024-02-14', amount: 120, category: 'Shopping', type: 'expense', description: "Valentine's gifts", merchant: 'Amazon' },
  { id: 't018', date: '2024-02-16', amount: 65, category: 'Transport', type: 'expense', description: 'Gas & Uber', merchant: 'Various' },
  { id: 't019', date: '2024-02-20', amount: 95, category: 'Utilities', type: 'expense', description: 'Utilities', merchant: 'City Utilities' },
  { id: 't020', date: '2024-02-22', amount: 200, category: 'Education', type: 'expense', description: 'Online course', merchant: 'Udemy' },
  { id: 't021', date: '2024-02-25', amount: 180, category: 'Entertainment', type: 'expense', description: 'Concert tickets', merchant: 'Ticketmaster' },

  // March 2024
  { id: 't022', date: '2024-03-01', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary', merchant: 'Employer Inc.' },
  { id: 't023', date: '2024-03-04', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent payment', merchant: 'City Apartments' },
  { id: 't024', date: '2024-03-07', amount: 310, category: 'Food & Dining', type: 'expense', description: 'Groceries', merchant: 'Fresh Market' },
  { id: 't025', date: '2024-03-10', amount: 750, category: 'Freelance', type: 'income', description: 'Logo design', merchant: 'Client C' },
  { id: 't026', date: '2024-03-12', amount: 520, category: 'Investment', type: 'income', description: 'Stock gains', merchant: 'Robinhood' },
  { id: 't027', date: '2024-03-15', amount: 95, category: 'Utilities', type: 'expense', description: 'Utilities', merchant: 'City Utilities' },
  { id: 't028', date: '2024-03-18', amount: 380, category: 'Shopping', type: 'expense', description: 'Spring wardrobe', merchant: 'H&M' },
  { id: 't029', date: '2024-03-20', amount: 65, category: 'Transport', type: 'expense', description: 'Transit pass', merchant: 'Metro Transit' },
  { id: 't030', date: '2024-03-22', amount: 150, category: 'Healthcare', type: 'expense', description: 'Dental checkup', merchant: 'Dental Studio' },
  { id: 't031', date: '2024-03-26', amount: 90, category: 'Entertainment', type: 'expense', description: 'Movies & streaming', merchant: 'Various' },
  { id: 't032', date: '2024-03-28', amount: 200, category: 'Food & Dining', type: 'expense', description: 'Birthday dinner', merchant: 'The Grand Restaurant' },

  // April 2024
  { id: 't033', date: '2024-04-01', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary', merchant: 'Employer Inc.' },
  { id: 't034', date: '2024-04-03', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent payment', merchant: 'City Apartments' },
  { id: 't035', date: '2024-04-05', amount: 280, category: 'Food & Dining', type: 'expense', description: 'Groceries', merchant: 'Fresh Market' },
  { id: 't036', date: '2024-04-08', amount: 1500, category: 'Freelance', type: 'income', description: 'Full site build', merchant: 'Client D' },
  { id: 't037', date: '2024-04-12', amount: 800, category: 'Travel', type: 'expense', description: 'Spring break trip', merchant: 'Airbnb' },
  { id: 't038', date: '2024-04-15', amount: 65, category: 'Transport', type: 'expense', description: 'Transit pass', merchant: 'Metro Transit' },
  { id: 't039', date: '2024-04-18', amount: 95, category: 'Utilities', type: 'expense', description: 'Utilities', merchant: 'City Utilities' },
  { id: 't040', date: '2024-04-20', amount: 350, category: 'Investment', type: 'income', description: 'Dividend', merchant: 'Vanguard' },
  { id: 't041', date: '2024-04-23', amount: 120, category: 'Entertainment', type: 'expense', description: 'Event tickets', merchant: 'Eventbrite' },
  { id: 't042', date: '2024-04-26', amount: 250, category: 'Shopping', type: 'expense', description: 'Electronics', merchant: 'Best Buy' },

  // May 2024
  { id: 't043', date: '2024-05-01', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary', merchant: 'Employer Inc.' },
  { id: 't044', date: '2024-05-03', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent payment', merchant: 'City Apartments' },
  { id: 't045', date: '2024-05-05', amount: 340, category: 'Food & Dining', type: 'expense', description: 'Groceries & cafes', merchant: 'Various' },
  { id: 't046', date: '2024-05-08', amount: 980, category: 'Freelance', type: 'income', description: 'Content writing', merchant: 'Client E' },
  { id: 't047', date: '2024-05-10', amount: 65, category: 'Transport', type: 'expense', description: 'Transit pass', merchant: 'Metro Transit' },
  { id: 't048', date: '2024-05-14', amount: 200, category: 'Healthcare', type: 'expense', description: 'Eye exam & glasses', merchant: 'Vision Center' },
  { id: 't049', date: '2024-05-18', amount: 95, category: 'Utilities', type: 'expense', description: 'Utilities', merchant: 'City Utilities' },
  { id: 't050', date: '2024-05-21', amount: 600, category: 'Investment', type: 'income', description: 'Portfolio gains', merchant: 'Fidelity' },
  { id: 't051', date: '2024-05-24', amount: 180, category: 'Shopping', type: 'expense', description: 'Home decor', merchant: 'IKEA' },
  { id: 't052', date: '2024-05-28', amount: 160, category: 'Entertainment', type: 'expense', description: 'Summer events', merchant: 'Various' },

  // June 2024
  { id: 't053', date: '2024-06-03', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary', merchant: 'Employer Inc.' },
  { id: 't054', date: '2024-06-04', amount: 1200, category: 'Housing', type: 'expense', description: 'Rent payment', merchant: 'City Apartments' },
  { id: 't055', date: '2024-06-06', amount: 390, category: 'Food & Dining', type: 'expense', description: 'Groceries & dining out', merchant: 'Various' },
  { id: 't056', date: '2024-06-09', amount: 2000, category: 'Freelance', type: 'income', description: 'Large project milestone', merchant: 'Client F' },
  { id: 't057', date: '2024-06-12', amount: 1200, category: 'Travel', type: 'expense', description: 'Summer vacation flight', merchant: 'Delta Airlines' },
  { id: 't058', date: '2024-06-15', amount: 65, category: 'Transport', type: 'expense', description: 'Transit pass', merchant: 'Metro Transit' },
  { id: 't059', date: '2024-06-18', amount: 95, category: 'Utilities', type: 'expense', description: 'Utilities', merchant: 'City Utilities' },
  { id: 't060', date: '2024-06-20', amount: 420, category: 'Investment', type: 'income', description: 'Dividend payout', merchant: 'Vanguard' },
  { id: 't061', date: '2024-06-24', amount: 300, category: 'Shopping', type: 'expense', description: 'Summer wardrobe', merchant: 'Various' },
  { id: 't062', date: '2024-06-27', amount: 210, category: 'Entertainment', type: 'expense', description: 'Festival tickets', merchant: 'Festive Events' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  'Salary': '#10b981',
  'Freelance': '#3b82f6',
  'Investment': '#8b5cf6',
  'Food & Dining': '#f59e0b',
  'Housing': '#ef4444',
  'Transport': '#6366f1',
  'Healthcare': '#ec4899',
  'Entertainment': '#14b8a6',
  'Shopping': '#f97316',
  'Utilities': '#64748b',
  'Travel': '#06b6d4',
  'Education': '#84cc16',
  'Other': '#a3a3a3',
};

export const INCOME_CATEGORIES: string[] = ['Salary', 'Freelance', 'Investment'];
export const EXPENSE_CATEGORIES: string[] = [
  'Food & Dining', 'Housing', 'Transport', 'Healthcare',
  'Entertainment', 'Shopping', 'Utilities', 'Travel', 'Education', 'Other'
];
