import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Receipt, 
  Package, 
  Tags, 
  LineChart, 
  IndianRupee, 
  Barcode, 
  FileText, 
  Users, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/pos', label: 'New Bill / POS', icon: Receipt },
  { path: '/inventory', label: 'Inventory', icon: Package },
  { path: '/categories', label: 'Categories', icon: Tags },
  { path: '/reports', label: 'Sales & Reports', icon: LineChart },
  { path: '/cashflow', label: 'Cash Flow', icon: IndianRupee },
  { path: '/barcode', label: 'Barcode', icon: Barcode },
  { path: '/gst', label: 'GST Reports', icon: FileText },
  { path: '/customers', label: 'Customers', icon: Users },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebar, user } = useAppStore();

  const businessCategory = user?.businessCategory || 'Supermarket / Grocery Store';
  const showBarcodeItem = ['Supermarket / Grocery Store', 'Pharmacy', 'Electronics Store', 'Clothing & Apparel', 'Hardware Store'].includes(businessCategory);

  const visibleNavItems = NAV_ITEMS.filter(item => {
    if (item.path === '/barcode') return showBarcodeItem;
    return true;
  });

  return (
    <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!sidebarCollapsed && <h2 className="brand-logo">Auvictas</h2>}
        {sidebarCollapsed && <div className="brand-logo-icon">AV</div>}
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <Icon size={24} className="nav-icon" />
              {!sidebarCollapsed && <span className="nav-label">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
