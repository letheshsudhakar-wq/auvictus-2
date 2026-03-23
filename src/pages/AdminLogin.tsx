import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Shield, User } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Highly secure hardcoded demo credentials
    if (username === 'auvictas_root' && password === 'admin123') {
      localStorage.setItem('auvictas_admin_auth', 'authenticated');
      navigate('/admin-console');
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f172a', fontFamily: 'var(--font-body)' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ width: '100%', maxWidth: '420px', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '16px', padding: '40px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '50%', backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', marginBottom: '16px' }}>
            <Shield size={32} />
          </div>
          <h1 style={{ color: 'white', fontSize: '24px', margin: 0, fontWeight: 700 }}>Auvictas Identity</h1>
          <p style={{ color: '#94a3b8', marginTop: '8px', fontSize: '14px' }}>Restricted System Administrator Portal</p>
        </div>

        <form onSubmit={handleAdminAuth}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#cbd5e1', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>Global Username</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '16px', top: '14px', color: '#64748b' }} />
              <input 
                autoFocus
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: '100%', padding: '12px 16px 12px 48px', backgroundColor: '#0f172a', border: error ? '1px solid #ef4444' : '1px solid #334155', borderRadius: '8px', color: 'white', fontSize: '15px', outline: 'none' }}
                placeholder="administrator alias"
              />
            </div>
          </div>
          <div style={{ marginBottom: '32px' }}>
            <label style={{ display: 'block', color: '#cbd5e1', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>Secure Passkey</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '14px', color: '#64748b' }} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '12px 16px 12px 48px', backgroundColor: '#0f172a', border: error ? '1px solid #ef4444' : '1px solid #334155', borderRadius: '8px', color: 'white', fontSize: '15px', outline: 'none' }}
                placeholder="••••••••"
              />
            </div>
            {error && <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '8px' }}>Security rejection. Invalid identity.</p>}
          </div>

          <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#38bdf8', color: '#0f172a', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '15px', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(56, 189, 248, 0.2)' }}>
            Elevate Privileges
          </button>
        </form>
      </motion.div>
    </div>
  );
};
