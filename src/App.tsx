import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';
import { useInventoryStore } from './store/useInventoryStore';
import { useCustomerStore } from './store/useCustomerStore';
import { useFinanceStore } from './store/useFinanceStore';

import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';

import { Splash } from './pages/Splash';
import { Registration } from './pages/Registration';
import { Plans } from './pages/Plans';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { POS } from './pages/POS';
import { Inventory } from './pages/Inventory';
import { Categories } from './pages/Categories';
import { Reports } from './pages/Reports';
import { CashFlow } from './pages/CashFlow';
import { Barcode } from './pages/Barcode';
import { GSTReports } from './pages/GSTReports';
import { Customers } from './pages/Customers';
import { Settings } from './pages/Settings';
import { PendingApproval } from './pages/PendingApproval';
import { AdminLogin } from './pages/AdminLogin';
import { AdminConsole } from './pages/AdminConsole';

const MainLayout = () => {
  const { user } = useAppStore();
  const navigate = useNavigate();
  const { initInventory } = useInventoryStore();
  const { initCustomers } = useCustomerStore();
  const { initFinance } = useFinanceStore();

  React.useEffect(() => {
    initInventory();
    initCustomers();
    initFinance();
  }, [initInventory, initCustomers, initFinance]);

  React.useEffect(() => {
    const status = localStorage.getItem('auvictas_paymentStatus') || user?.paymentStatus;
    const expiry = localStorage.getItem('auvictas_expiry') || user?.planExpiry;

    if (status === 'pending') {
      navigate('/pending');
    } else if (expiry && new Date() > new Date(expiry)) {
      navigate('/pending');
    }
  }, [user, navigate]);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopNavbar />
        <main className="scrollable-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const AuthLayout = () => {
  return <Outlet />;
};

function App() {
  const { isOnboarded } = useAppStore();

  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-console" element={<AdminConsole />} />

        {!isOnboarded ? (
          <Route element={<AuthLayout />}>
            <Route path="/" element={<Splash />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/login" element={<Login />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        ) : (
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/pos" element={<POS />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/cashflow" element={<CashFlow />} />
            <Route path="/barcode" element={<Barcode />} />
            <Route path="/gst" element={<GSTReports />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/pending" element={<PendingApproval />} />
            {/* Redirect root to dashboard when onboarded */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        )}
      </Routes>
    </Router>
  );
}

export default App;
