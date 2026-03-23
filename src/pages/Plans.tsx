import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Shield, Zap, Diamond } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const PLANS = [
  {
    name: 'Silver',
    price: '3,999',
    icon: Shield,
    color: '#9CA3AF',
    features: ['1 Terminal', '500 Inventory Items', 'Basic GST Reports', 'Barcode Scanning'],
    missing: ['WhatsApp Billing', 'Multi-branch', 'Customer Loyalty', 'Priority Support', 'CA Export']
  },
  {
    name: 'Gold',
    price: '7,499',
    icon: Zap,
    color: '#FDCB6E',
    popular: true,
    features: ['3 Terminals', '5,000 Inventory Items', 'Advanced GST Reports', 'Barcode Scanning', 'WhatsApp Billing', 'Customer Loyalty'],
    missing: ['Multi-branch', 'Priority Support', 'CA Export']
  },
  {
    name: 'Diamond',
    price: '14,999',
    icon: Diamond,
    color: '#00B894',
    features: ['Unlimited Terminals', 'Unlimited Items', 'Full GST + CA Export', 'Barcode Scanning', 'WhatsApp Billing', 'Customer Loyalty', 'Multi-branch', 'Priority Support'],
    missing: []
  }
];

export const Plans: React.FC = () => {
  const navigate = useNavigate();
  const { setOnboarded } = useAppStore();
  const [selectedPlan, setSelectedPlan] = useState('Gold');
  const [showQR, setShowQR] = useState(false);

  const handleSelectPlan = () => {
    setShowQR(true);
  };

  const handlePaymentComplete = () => {
    setShowQR(false);
    
    // Simulate payment capture logic mapping active metrics
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 1); // 1 Year Renewal Rate
    
    localStorage.setItem('auvictas_planType', selectedPlan);
    localStorage.setItem('auvictas_expiry', expiry.toISOString());
    localStorage.setItem('auvictas_paymentStatus', 'pending');
    
    setOnboarded(true);
    navigate('/pending');
  };

  return (
    <div className="auth-layout" style={{ flexWrap: 'wrap', overflowY: 'auto' }}>
      <div style={{ width: '100%', padding: '60px 20px 40px', textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: '40px', marginBottom: '16px', fontFamily: 'var(--font-head)' }}>Select a Plan</h1>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.7)' }}>Choose the subscription that fits your business needs.</p>
      </div>

      <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '24px', padding: '0 20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {PLANS.map((plan, i) => {
          const Icon = plan.icon;
          const isSelected = selectedPlan === plan.name;
          return (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              onClick={() => setSelectedPlan(plan.name)}
              className="card"
              style={{ 
                flex: '1 1 300px', 
                maxWidth: '380px', 
                cursor: 'pointer',
                position: 'relative',
                border: isSelected ? `2px solid ${plan.color}` : '1px solid var(--color-border)',
                transform: isSelected ? 'translateY(-8px)' : 'none',
                boxShadow: isSelected ? `0 12px 24px ${plan.color}20` : 'var(--shadow)',
              }}
            >
              {plan.popular && (
                <div style={{ position: 'absolute', top: 0, right: '32px', transform: 'translateY(-50%)', background: plan.color, color: '#000', padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 600 }}>
                  MOST POPULAR
                </div>
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ padding: '12px', borderRadius: '12px', background: `${plan.color}15`, color: plan.color }}>
                  <Icon size={24} />
                </div>
                <h3 style={{ fontSize: '24px', margin: 0 }}>{plan.name}</h3>
              </div>
              
              <div style={{ marginBottom: '32px' }}>
                <span style={{ fontSize: '36px', fontWeight: 700, fontFamily: 'var(--font-head)' }}>₹{plan.price}</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>/yr</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Check size={18} color="#00B894" />
                    <span style={{ fontSize: '15px' }}>{f}</span>
                  </div>
                ))}
                {plan.missing.map(m => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.5 }}>
                    <Check size={18} color="transparent" />
                    <span style={{ fontSize: '15px', textDecoration: 'line-through' }}>{m}</span>
                  </div>
                ))}
              </div>
              
              <button 
                className={`btn ${isSelected ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', height: '48px', fontSize: '16px', pointerEvents: isSelected ? 'none' : 'auto' }}
              >
                {isSelected ? 'Selected' : 'Select Plan'}
              </button>
            </motion.div>
          );
        })}
      </div>
      
      <div style={{ width: '100%', textAlign: 'center', padding: '40px 20px' }}>
        <button className="btn btn-primary" onClick={handleSelectPlan} style={{ padding: '12px 40px', fontSize: '16px' }}>
          Proceed to Payment Dashboard
        </button>
      </div>

      {showQR && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="card" style={{ maxWidth: '400px', width: '90%', textAlign: 'center', padding: '32px' }}>
            <h2 style={{ marginBottom: '8px' }}>Complete Payment</h2>
            <p className="text-secondary" style={{ marginBottom: '24px' }}>Scan the UPI QR code below to activate your {selectedPlan} plan</p>
            
            <div style={{ background: 'white', padding: '16px', borderRadius: '16px', display: 'inline-block', marginBottom: '24px' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(`upi://pay?pa=7022160982@kotak811&pn=AuvictasSoftware&am=${PLANS.find(p => p.name === selectedPlan)?.price.replace(',', '')}`)}`} 
                alt="UPI Payment QR Code" 
                style={{ width: '250px', height: '250px' }}
              />
            </div>
            
            <div style={{ fontWeight: 600, fontSize: '18px', color: 'var(--color-primary)', marginBottom: '8px' }}>
              UPI ID: 7022160982@kotak811
            </div>

            <button className="btn btn-primary" style={{ width: '100%', marginTop: '16px', height: '48px', fontSize: '16px' }} onClick={handlePaymentComplete}>
               I have completed the payment
            </button>
            <button className="btn btn-ghost" style={{ width: '100%', marginTop: '8px' }} onClick={() => setShowQR(false)}>
               Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
