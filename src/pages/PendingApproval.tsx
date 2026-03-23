import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Unlock, Zap, RefreshCcw, PhoneCall } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const PendingApproval: React.FC = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAppStore();
  const [dots, setDots] = useState('');

  useEffect(() => {
    // Basic loading animation
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const handleSimulateApproval = () => {
    if (user) {
      setUser({ ...user, paymentStatus: 'approved' });
      // In a real app, this happens via webhook or backend polling. 
      // We navigate them directly after state update:
      localStorage.setItem('auvictas_paymentStatus', 'approved');
      navigate('/dashboard');
    }
  };

  const isRenewal = user?.paymentStatus === 'approved' && user?.planExpiry && new Date() > new Date(user.planExpiry);

  if (isRenewal) {
    return (
      <div className="auth-layout" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div className="card" style={{ maxWidth: '500px', textAlign: 'center', padding: '48px', border: '1px solid var(--color-danger)' }}>
          <div style={{ padding: '24px', borderRadius: '50%', background: 'rgba(255, 71, 87, 0.1)', color: 'var(--color-danger)', display: 'inline-block', marginBottom: '24px' }}>
            <RefreshCcw size={48} />
          </div>
          <h1 style={{ marginBottom: '16px' }}>License Expired</h1>
          <p className="text-secondary" style={{ fontSize: '18px', marginBottom: '32px' }}>
            Your Auvictas Software license has naturally expired. You must renew your plan to regain operational access.
          </p>
          <button className="btn btn-primary" style={{ height: '54px', fontSize: '16px', width: '100%' }} onClick={() => navigate('/plans')}>
             Renew License Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-layout" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div className="card" style={{ maxWidth: '500px', textAlign: 'center', padding: '48px' }}>
        <div style={{ padding: '24px', borderRadius: '50%', background: 'rgba(15, 52, 96, 0.1)', color: 'var(--color-primary)', display: 'inline-block', marginBottom: '24px' }}>
          <ShieldAlert size={48} />
        </div>
        <h1 style={{ marginBottom: '16px' }}>Verification Pending</h1>
        <p className="text-secondary" style={{ fontSize: '18px', marginBottom: '32px' }}>
          We have successfully received your payment payload. Our administration team manually reviews accounts for security. Please wait while we verify your business compliance{dots}
        </p>

        <div style={{ padding: '16px', background: 'rgba(0,0,0,0.03)', borderRadius: '12px', marginBottom: '24px' }}>
           <p className="text-secondary" style={{ fontSize: '14px' }}>Plan Selected: <strong style={{ color: 'var(--color-text-primary)' }}>{user?.planType}</strong></p>
           <p className="text-secondary" style={{ fontSize: '14px' }}>Status: <strong style={{ color: 'var(--color-warning)' }}>Reviewing Payment</strong></p>
        </div>

        {/* Emergency Contact Block */}
        <div style={{ padding: '20px', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center' }}>
           <div style={{ backgroundColor: 'rgba(0, 184, 148, 0.1)', padding: '12px', borderRadius: '50%', color: 'var(--color-primary)' }}>
             <PhoneCall size={20} />
           </div>
           <div style={{ textAlign: 'left' }}>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Need immediate activation?</p>
             <a href="tel:+919148525078" style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: 'var(--color-text-primary)', textDecoration: 'none', display: 'block', marginTop: '4px' }}>
                +91 91485 25078
             </a>
           </div>
        </div>
        
      </div>
    </div>
  );
};
