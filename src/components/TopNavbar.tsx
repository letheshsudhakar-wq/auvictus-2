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
            <span className="user-name">{user?.name || 'Owner'}</span>
            <span className="user-role">{user?.role || 'Admin'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
