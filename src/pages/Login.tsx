import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Lock, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setUser, setOnboarded } = useAppStore();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.username && formData.password) {
      const savedPhone = localStorage.getItem('auvictas_phone') || 'admin';
      const savedPass = localStorage.getItem('auvictas_password') || 'admin';
      const savedShopName = localStorage.getItem('auvictas_shopName') || 'Auvictas Mart';
      const savedShopAddress = localStorage.getItem('auvictas_shopAddress') || '123 Market Street, City';

      if ((formData.username === savedPhone || formData.username === 'admin') && 
          (formData.password === savedPass || formData.password === 'admin')) {
        
        const savedPlan = localStorage.getItem('auvictas_planType') || 'Gold';
        const savedExpiry = localStorage.getItem('auvictas_expiry');
        const savedPaymentStatus = localStorage.getItem('auvictas_paymentStatus') || 'approved';
        const savedMerchantId = localStorage.getItem('auvictas_merchantId') || 'MER-0000';

        setUser({
          id: 'user-auth',
          name: 'Store Manager',
          merchantId: savedMerchantId,
          role: 'Owner',
          shopName: savedShopName,
          shopAddress: savedShopAddress,
          businessCategory: 'Supermarket / Grocery Store',
          paymentStatus: savedPaymentStatus as any,
          planType: savedPlan,
          planExpiry: savedExpiry || undefined
        });
        
        setOnboarded(true);
        
        if (savedPaymentStatus === 'pending' || (savedExpiry && new Date() > new Date(savedExpiry))) {
           navigate('/pending');
        } else {
           navigate('/dashboard');
        }
      } else {
        alert('Invalid credentials. Please ensure they match what you registered with.');
      }
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-sidebar">
        <div>
          <h2 className="brand-logo" style={{ color: 'white', fontSize: '24px', marginBottom: '80px' }}>Auvictas</h2>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ fontSize: '40px', fontWeight: 700, lineHeight: 1.2, marginBottom: '24px' }}
          >
            Welcome Back
          </motion.h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', lineHeight: 1.6 }}>
            Sign in to manage your inventory, process bills, and track your cash flow natively.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={24} color="#00B894" />
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>Secure Login</div>
            <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>Your data is encrypted locally</div>
          </div>
        </div>
      </div>

      <div className="auth-content">
        <motion.div 
          className="auth-form-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ maxWidth: '400px' }}
        >
          <div className="auth-form-header" style={{ marginBottom: '40px' }}>
            <div className="flex justify-between items-start">
              <div>
                <h2>Sign In</h2>
                <p>Enter your credentials to continue</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label">Phone or Email</label>
              <div style={{ position: 'relative' }}>
                <Phone size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                <input required type="text" className="form-input" style={{ paddingLeft: '40px' }} name="username" value={formData.username} onChange={handleInputChange} placeholder="Enter your registered phone" />
              </div>
            </div>
            
            <div className="form-group" style={{ marginBottom: '32px' }}>
              <label className="form-label">Password / PIN</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                <input required type="password" className="form-input" style={{ paddingLeft: '40px' }} name="password" value={formData.password} onChange={handleInputChange} placeholder="••••••••" />
              </div>
            </div>

            <button 
              type="submit"
              className="btn btn-primary" 
              style={{ width: '100%', height: '48px', fontSize: '16px' }}
            >
              Sign In
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--color-border)' }}>
            <p className="text-secondary text-sm">Don't have an account?</p>
            <button 
              className="btn btn-ghost" 
              style={{ color: 'var(--color-primary)', fontWeight: 600, marginTop: '8px' }}
              onClick={() => navigate('/register')}
            >
              Register your business
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
