import React, { useState } from 'react';
import { Users, Filter, Download } from 'lucide-react';
import { useCustomerStore } from '../store/useCustomerStore';
import { useAppStore } from '../store/useAppStore';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const Customers: React.FC = () => {
  const { customers } = useCustomerStore();
  const { user } = useAppStore();
  const [filterPeriod, setFilterPeriod] = useState<number>(30); // 30, 90, 365
  const [searchQuery, setSearchQuery] = useState('');

  const today = new Date();
  const filteredCustomers = customers.filter(c => {
    const lastVisit = new Date(c.lastVisit);
    const diffTime = Math.abs(today.getTime() - lastVisit.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays <= filterPeriod && c.phone.includes(searchQuery);
  });

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text(user?.shopName || "Auvictas Supermarket", 14, 20);
    doc.setFontSize(14);
    
    const periodStr = filterPeriod === 30 ? "1 Month" : filterPeriod === 90 ? "3 Months" : "1 Year";
    doc.text(`Customer Activity Directory - Last ${periodStr}`, 14, 30);
    
    const tableBody = filteredCustomers.map((c, index) => [
      index + 1,
      `+91 ${c.phone}`,
      c.visits.toString(),
      `Rs ${c.totalSpent.toFixed(2)}`,
      new Date(c.lastVisit).toLocaleDateString()
    ]);

    autoTable(doc, {
      startY: 40,
      head: [['#', 'Phone Number', 'Total Visits', 'Total Spent', 'Last Visit Date']],
      body: tableBody,
      theme: 'striped',
      headStyles: { fillColor: [15, 52, 96] }
    });

    doc.save(`Customer_Report_${periodStr}.pdf`);
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <h1>Customer Directory</h1>
        <button className="btn btn-primary" onClick={downloadPDF} disabled={filteredCustomers.length === 0}>
          <Download size={18} /> Download PDF
        </button>
      </div>

      <div className="card">
        <div className="flex gap-4 items-center" style={{ marginBottom: '24px' }}>
          <div className="search-bar" style={{ flex: 1, maxWidth: '400px' }}>
            <Users size={18} color="var(--color-text-muted)" />
            <input 
              type="text" 
              placeholder="Search by phone number..." 
              className="search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter size={18} color="var(--color-text-muted)" />
            <span style={{ fontWeight: 600 }}>Filter Activity:</span>
            <select 
              className="form-input" 
              value={filterPeriod} 
              onChange={(e) => setFilterPeriod(Number(e.target.value))}
              style={{ padding: '8px 12px', minWidth: '150px' }}
            >
              <option value={30}>Last 1 Month</option>
              <option value={90}>Last 3 Months</option>
              <option value={365}>Last 1 Year</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Phone Number</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Total Spent</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Total Visits</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Last Visit</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No customer traffic logged in this period. Process a bill with a mobile number to see them here!
                  </td>
                </tr>
              ) : (
                filteredCustomers.map(customer => (
                  <tr key={customer.id} style={{ borderBottom: '1px solid var(--color-border)', transition: 'var(--transition)' }}>
                    <td style={{ padding: '16px', fontWeight: 600, color: 'var(--color-primary)' }}>
                       +91 {customer.phone}
                    </td>
                    <td style={{ padding: '16px', fontWeight: 600 }}>
                      ₹{customer.totalSpent.toFixed(2)}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span className="badge badge-success">{customer.visits} Visits</span>
                    </td>
                    <td style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>
                      {new Date(customer.lastVisit).toLocaleDateString()} at {new Date(customer.lastVisit).toLocaleTimeString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
