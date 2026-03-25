import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Store, User, Building, Phone, Mail, FileText, CheckCircle2, Lock, MapPin } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const Registration: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAppStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    organisationName: '',
    shopName: '',
    shopAddress: '',
    businessCategory: 'Supermarket / Grocery Store',
    appStoreName: '',
    gstNumber: '',
    fssaiNumber: '',
    panNumber: '',
    phoneNumber: '',
    emailAddress: '',
    password: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      // Save to localStorage for demo auth
      const generatedMerchantId = `MER-${Math.floor(1000 + Math.random() * 9000)}`;
      localStorage.setItem('auvictas_merchantId', generatedMerchantId);
      localStorage.setItem('auvictas_phone', formData.phoneNumber);
      localStorage.setItem('auvictas_password', formData.password);
      localStorage.setItem('auvictas_shopName', formData.shopName);
      localStorage.setItem('auvictas_shopAddress', formData.shopAddress);
      
      setUser({
        id: 'user-1',
        merchantId: generatedMerchantId,
        name: formData.organisationName.split(' ')[0] || 'Owner',
        role: 'Owner',
        shopName: formData.shopName,
        shopAddress: formData.shopAddress,
        businessCategory: formData.businessCategory
      });
      navigate('/plans');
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
            Setup your<br />business profile
          </motion.h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', lineHeight: 1.6 }}>
            Join thousands of modern retail stores powering their operations with Auvictas.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={24} color="#00B894" />
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>Fast & Secure</div>
            <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>Takes less than 2 minutes</div>
          </div>
        </div>
      </div>

      <div className="auth-content">
        <motion.div 
          className="auth-form-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="progress-steps">
            {[1, 2, 3].map(i => (
              <div key={i} className={`step-indicator ${step === i ? 'active' : step > i ? 'completed' : ''}`} />
            ))}
          </div>

          <div className="auth-form-header">
            <div className="flex justify-between items-start">
              <div>
                <h2>{step === 1 ? 'Basic Details' : step === 2 ? 'Compliance Info' : 'Contact Details'}</h2>
                <p>Step {step} of 3</p>
              </div>
              <button className="btn btn-ghost" onClick={() => navigate('/login')}>
                Verify & Sign In
              </button>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="form-group">
                <label className="form-label">Organisation Name <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <Building size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="text" className="form-input" style={{ paddingLeft: '40px' }} name="organisationName" value={formData.organisationName} onChange={handleInputChange} placeholder="Enter your registered company name" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Shop Name <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <Store size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="text" className="form-input" style={{ paddingLeft: '40px' }} name="shopName" value={formData.shopName} onChange={handleInputChange} placeholder="e.g. Modern Supermart" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Shop Address <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="text" className="form-input" style={{ paddingLeft: '40px' }} name="shopAddress" value={formData.shopAddress} onChange={handleInputChange} placeholder="e.g. 123 Main Street, City" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Business Category <span className="text-danger">*</span></label>
                <select required className="form-input" name="businessCategory" value={formData.businessCategory} onChange={handleInputChange}>
                  <option>Supermarket / Grocery Store</option>
                  <option>Restaurant & Café</option>
                  <option>Pharmacy</option>
                  <option>Electronics Store</option>
                  <option>Clothing & Apparel</option>
                  <option>Hardware Store</option>
                  <option>Bakery & Confectionery</option>
                  <option>General Retail</option>
                </select>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="form-group">
                <label className="form-label">GST Number <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <FileText size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="text" className="form-input" style={{ paddingLeft: '40px', textTransform: 'uppercase' }} name="gstNumber" value={formData.gstNumber} onChange={handleInputChange} placeholder="15-char alphanumeric" maxLength={15} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Upload GST Certificate (PDF) <span className="text-danger">*</span></label>
                <input required type="file" accept=".pdf" className="form-input" style={{ padding: '8px' }} />
              </div>
              
              {(formData.businessCategory === 'Restaurant & Café' || formData.businessCategory === 'Bakery & Confectionery') && (
                <>
                  <div className="form-group">
                    <label className="form-label">FSSAI Number <span className="text-danger">*</span></label>
                    <div style={{ position: 'relative' }}>
                      <FileText size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                      <input required type="text" className="form-input" style={{ paddingLeft: '40px' }} name="fssaiNumber" value={formData.fssaiNumber} onChange={handleInputChange} placeholder="14-digit FSSAI" maxLength={14} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Upload FSSAI Certificate (PDF) <span className="text-danger">*</span></label>
                    <input required type="file" accept=".pdf" className="form-input" style={{ padding: '8px' }} />
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label">PAN Number <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <FileText size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="text" className="form-input" style={{ paddingLeft: '40px', textTransform: 'uppercase' }} name="panNumber" value={formData.panNumber} onChange={handleInputChange} placeholder="10-char PAN" maxLength={10} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="form-group">
                <label className="form-label">Phone Number <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--color-text-primary)', fontWeight: 600 }}>+91</span>
                  <Phone size={18} style={{ position: 'absolute', left: '46px', top: '12px', color: 'var(--color-text-muted)', width: '1px', opacity: 0 }} />
                  <input required type="tel" className="form-input" style={{ paddingLeft: '48px' }} name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} placeholder="10-digit mobile number" maxLength={10} minLength={10} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="email" className="form-input" style={{ paddingLeft: '40px' }} name="emailAddress" value={formData.emailAddress} onChange={handleInputChange} placeholder="owner@business.com" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">App Store Name / Alias <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="text" className="form-input" style={{ paddingLeft: '40px' }} name="appStoreName" value={formData.appStoreName} onChange={handleInputChange} placeholder="Unique identifier (e.g. modern-mart)" />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: '16px' }}>
                <label className="form-label">Set Admin Password <span className="text-danger">*</span></label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                  <input required type="password" className="form-input" style={{ paddingLeft: '40px' }} name="password" value={formData.password} onChange={handleInputChange} placeholder="Create a secure password" />
                </div>
              </div>
            </motion.div>
          )}

            <div style={{ display: 'flex', gap: '16px', marginTop: '40px' }}>
              {step > 1 && (
                <button 
                  type="button"
                  className="btn btn-outline" 
                  style={{ flex: 1, height: '48px' }}
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </button>
              )}
              <button 
                type="submit"
                className="btn btn-primary" 
                style={{ flex: 2, height: '48px', fontSize: '16px' }}
              >
                {step === 3 ? 'Complete Registration' : 'Continue'}
              </button>
            </div>
          </form>

        </motion.div>
      </div>
    </div>
  );
};
