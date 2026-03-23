import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, CheckCircle, XCircle, FileText, Download, Building, Phone, Search } from 'lucide-react';

export const AdminConsole: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Real Local User State + Mock Data
  const [localUserStatus, setLocalUserStatus] = useState<string>('approved');
  const localMerchantId = localStorage.getItem('auvictas_merchantId') || `MER-${Math.floor(1000 + Math.random() * 9000)}`;
  const localShopName = localStorage.getItem('auvictas_shopName') || 'Local Test Merchant';
  const localPhone = localStorage.getItem('auvictas_phone') || '9999999999';
  const localPlan = localStorage.getItem('auvictas_planType') || 'Gold';
  
  useEffect(() => {
    // Enforce Admin Verification Shield
    if (localStorage.getItem('auvictas_admin_auth') !== 'authenticated') {
      navigate('/admin');
    }
    setLocalUserStatus(localStorage.getItem('auvictas_paymentStatus') || 'approved');
  }, [navigate]);

  const handleSignOut = () => {
    localStorage.removeItem('auvictas_admin_auth');
    navigate('/admin');
  };

  const approveLocalUser = () => {
    localStorage.setItem('auvictas_paymentStatus', 'approved');
    setLocalUserStatus('approved');
    alert(`License successfully approved for ${localShopName}`);
  };

  // Mock list containing actual local user + dummy entities
  const merchants = [
    {
      id: localMerchantId,
      name: localShopName,
      phone: `+91 ${localPhone}`,
      plan: localPlan,
      status: localUserStatus,
      docs: ['Aadhar', 'GST Certificate'],
      isLiveLocal: true
    },
    {
      id: 'MER-1029',
      name: 'Freshers Grocery HQ',
      phone: '+91 8882736451',
      plan: 'Silver',
      status: 'pending',
      docs: ['Aadhar', 'Trade License', 'FSSAI'],
      isLiveLocal: false
    },
    {
      id: 'MER-9943',
      name: 'Metro Pharmacy',
      phone: '+91 9384756122',
      plan: 'Diamond',
      status: 'approved',
      docs: ['Aadhar', 'Drug License'],
      isLiveLocal: false
    }
  ];

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: '#cbd5e1', fontFamily: 'var(--font-body)' }}>
      {/* Admin Navbar */}
      <div style={{ borderBottom: '1px solid #1e293b', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Shield color="#38bdf8" size={24} />
          <h2 style={{ margin: 0, color: 'white', fontWeight: 600 }}>Auvictas SuperAdmin</h2>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#94a3b8' }}>Session: Root</span>
          <button style={{ backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', padding: '6px 16px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' }} onClick={handleSignOut}>
            Terminate Session
          </button>
        </div>
      </div>

      {/* Main Board */}
      <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
          <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' }}>
             <h3 style={{ margin: 0, color: '#94a3b8', fontSize: '14px', fontWeight: 500 }}>Pending Compliance Checks</h3>
             <p style={{ margin: '12px 0 0 0', color: 'white', fontSize: '32px', fontWeight: 700 }}>
               {merchants.filter(m => m.status === 'pending').length}
             </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' }}>
             <h3 style={{ margin: 0, color: '#94a3b8', fontSize: '14px', fontWeight: 500 }}>Active Merchant Licenses</h3>
             <p style={{ margin: '12px 0 0 0', color: 'white', fontSize: '32px', fontWeight: 700 }}>
               {merchants.filter(m => m.status === 'approved').length + 842}
             </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' }}>
             <h3 style={{ margin: 0, color: '#94a3b8', fontSize: '14px', fontWeight: 500 }}>Total License Revenue (INR)</h3>
             <p style={{ margin: '12px 0 0 0', color: '#10b981', fontSize: '32px', fontWeight: 700 }}>₹94.2M</p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: 'white', margin: 0 }}>Merchant License Approvals</h2>
          
          {/* Admin Merchant ID Search Bar */}
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '12px' }} />
            <input 
              type="text" 
              placeholder="Search by Merchant ID or Name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '10px 16px 10px 36px', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: 'white', fontSize: '14px', outline: 'none' }}
            />
          </div>
        </div>
        
        <div style={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #334155', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', backgroundColor: '#0f172a' }}>
                <th style={{ padding: '16px 24px', color: '#94a3b8', fontWeight: 600, fontSize: '13px' }}>MERCHANT ID</th>
                <th style={{ padding: '16px 24px', color: '#94a3b8', fontWeight: 600, fontSize: '13px' }}>BUSINESS DETAILS</th>
                <th style={{ padding: '16px 24px', color: '#94a3b8', fontWeight: 600, fontSize: '13px' }}>PLAN (PAID)</th>
                <th style={{ padding: '16px 24px', color: '#94a3b8', fontWeight: 600, fontSize: '13px' }}>COMPLIANCE DOCS</th>
                <th style={{ padding: '16px 24px', color: '#94a3b8', fontWeight: 600, fontSize: '13px', textAlign: 'right' }}>DECISION</th>
              </tr>
            </thead>
            <tbody>
              {merchants.filter(m => m.id.toLowerCase().includes(searchQuery.toLowerCase()) || m.name.toLowerCase().includes(searchQuery.toLowerCase())).map(merchant => (
                <tr key={merchant.id} style={{ borderBottom: '1px solid #334155' }}>
                  <td style={{ padding: '16px 24px', fontWeight: 500, color: 'white' }}>{merchant.id}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white', fontWeight: 500 }}><Building size={14} color="#94a3b8"/> {merchant.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '13px', marginTop: '4px' }}><Phone size={12}/> {merchant.phone}</div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <span style={{ backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600 }}>{merchant.plan}</span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {merchant.docs.map(doc => (
                        <div key={doc} style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#0f172a', border: '1px solid #334155', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer', color: '#e2e8f0' }} onClick={() => alert(`Simulating viewing ${doc} PDF for ${merchant.name}...`)}>
                          <FileText size={12} color="#38bdf8" /> {doc}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    {merchant.status === 'approved' ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '14px', fontWeight: 500 }}>
                        <CheckCircle size={16} /> Approved
                      </span>
                    ) : (
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button 
                          style={{ backgroundColor: '#10b981', color: '#0f172a', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                          onClick={merchant.isLiveLocal ? approveLocalUser : () => alert('Mock approval completed.')}
                        >
                          <CheckCircle size={14} /> Approve
                        </button>
                        <button style={{ backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <XCircle size={14} /> Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
