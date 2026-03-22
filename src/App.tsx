import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';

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

const MainLayout = () => {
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
