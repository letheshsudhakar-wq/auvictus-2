import React from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { FileText, Download } from 'lucide-react';
import { format } from 'date-fns';

export const GSTReports: React.FC = () => {
  const { gstRecords } = useFinanceStore();

  const totalTaxable = gstRecords.reduce((acc, cur) => acc + cur.taxableAmount, 0);
  const totalCGST = gstRecords.reduce((acc, cur) => acc + cur.cgst, 0);
  const totalSGST = gstRecords.reduce((acc, cur) => acc + cur.sgst, 0);
  const totalIGST = gstRecords.reduce((acc, cur) => acc + cur.igst, 0);

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <h1>GST Reports</h1>
        <button className="btn btn-primary" onClick={() => alert('CA Export requires Diamond Plan :)')}>
          <Download size={18} /> Export JSON for Portal
        </button>
      </div>

      <div className="grid grid-cols-4 gap-6" style={{ marginBottom: '32px' }}>
        <div className="card">
          <p className="text-secondary text-sm">Total Taxable Value</p>
          <h2 className="display-number">₹{totalTaxable.toFixed(2)}</h2>
        </div>
        <div className="card">
          <p className="text-secondary text-sm">CGST Collected</p>
          <h2 className="display-number">₹{totalCGST.toFixed(2)}</h2>
        </div>
        <div className="card">
          <p className="text-secondary text-sm">SGST Collected</p>
          <h2 className="display-number">₹{totalSGST.toFixed(2)}</h2>
        </div>
        <div className="card bg-primary text-white" style={{ background: 'var(--color-primary)', color: 'white' }}>
          <p className="text-secondary text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>Total Tax Collected</p>
          <h2 className="display-number" style={{ color: 'white' }}>₹{(totalCGST + totalSGST + totalIGST).toFixed(2)}</h2>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '24px' }} className="flex items-center gap-2">
          <FileText size={24} /> GSTR-1 Summary (B2C & B2B)
        </h2>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg)' }}>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)' }}>Bill No</th>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)' }}>Date</th>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)' }}>Type</th>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)', textAlign: 'right' }}>Taxable Amt</th>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)', textAlign: 'right' }}>CGST</th>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)', textAlign: 'right' }}>SGST</th>
              <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)', textAlign: 'right' }}>Total Tax</th>
            </tr>
          </thead>
          <tbody>
            {gstRecords.length === 0 ? (
              <tr>
                 <td colSpan={7} style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No GST invoices generated yet. Create a bill from POS to see data.
                 </td>
              </tr>
            ) : (
              gstRecords.map(record => (
                <tr key={record.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 500 }}>{record.billNo}</td>
                  <td style={{ padding: '12px 16px' }}>{format(new Date(record.date), 'dd MMM yyyy')}</td>
                  <td style={{ padding: '12px 16px' }}><span className="badge badge-warning">{record.type}</span></td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>₹{record.taxableAmount.toFixed(2)}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>₹{record.cgst.toFixed(2)}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>₹{record.sgst.toFixed(2)}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', fontWeight: 600 }}>₹{record.totalGst.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
