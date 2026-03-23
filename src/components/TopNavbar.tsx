import React from 'react';
import { Search, Bell, Sun, Moon, User as UserIcon } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const TopNavbar: React.FC = () => {
  const { user, theme, toggleTheme } = useAppStore();

  return (
    <header className="top-navbar">
      <div className="search-bar">
        <Search size={20} className="search-icon" />
        <input 
          type="text" 
          placeholder="Ctrl+K to search anywhere..." 
          className="search-input"
        />
      </div>

      <div className="nav-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button className="icon-btn notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="badge-dot"></span>
        </button>

        <div className="user-profile">
          <div className="avatar">
            <UserIcon size={20} />
          </div>
          <div className="user-details">
            <span className="user-name" style={{ fontWeight: 600 }}>{user?.name || 'Owner'}</span>
            <span className="user-role" style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#e2e8f0', color: '#475569', padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 700, marginTop: '2px' }}>
              {user?.merchantId || 'MER-XXXX'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
