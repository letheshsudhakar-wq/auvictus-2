import React, { useState } from 'react';
import { Download, Calendar, Activity, IndianRupee } from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { useAppStore } from '../store/useAppStore';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const Reports: React.FC = () => {
  const { cashFlow } = useFinanceStore();
  const { user } = useAppStore();
  const [reportType, setReportType] = useState<'Daily' | 'Monthly'>('Daily');

  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getTime();

  // Extract all incoming sales logs
  const salesRecords = cashFlow.filter(c => c.type === 'IN' && c.category === 'Sales');

  const filteredData = salesRecords.filter(record => {
    const recordTime = new Date(record.date).getTime();
    if (reportType === 'Daily') return recordTime >= startOfDay;
    if (reportType === 'Monthly') return recordTime >= startOfMonth;
    return true;
  });

  const totalSales = filteredData.reduce((sum, item) => sum + item.amount, 0);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text((user?.shopName || "Auvictas Supermarket").toUpperCase(), 14, 20);
    
    doc.setFontSize(14);
    doc.text(`${reportType} Sales Report`, 14, 30);
    
    doc.setFontSize(10);
    const dateStr = reportType === 'Daily' 
      ? today.toLocaleDateString() 
      : `${today.toLocaleString('default', { month: 'long' })} ${today.getFullYear()}`;
      
    doc.text(`Period: ${dateStr}`, 14, 38);
    doc.text(`Total Sales Amount: Rs ${totalSales.toFixed(2)}`, 140, 38);

    const tableBody = filteredData.map((c, index) => [
      index + 1,
      new Date(c.date).toLocaleString(),
      c.description || 'N/A',
      c.paymentMode || 'CASH',
      `Rs ${c.amount.toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 45,
      head: [['#', 'Date & Time', 'Transaction Ref', 'Payment Mode', 'Amount']],
      body: tableBody,
      theme: 'grid',
      headStyles: { fillColor: [15, 52, 96] }
    });

    doc.save(`${reportType}_Sales_Report_${Date.now().toString().slice(-6)}.pdf`);
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <h1>Sales & Analytics</h1>
        <button className="btn btn-primary" onClick={downloadPDF} disabled={filteredData.length === 0}>
           <Download size={18} /> Download {reportType} PDF
        </button>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-3 gap-6" style={{ marginBottom: '24px' }}>
        <div className="card flex items-center gap-4">
          <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0, 184, 148, 0.1)', color: 'var(--color-success)' }}>
            <IndianRupee size={28} />
          </div>
          <div>
            <p className="text-secondary text-sm">Total {reportType} Revenue</p>
            <h2 style={{ fontSize: '24px', margin: 0 }}>₹{totalSales.toLocaleString()}</h2>
          </div>
        </div>
        
        <div className="card flex items-center gap-4">
          <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(15, 52, 96, 0.1)', color: 'var(--color-primary)' }}>
            <Activity size={28} />
          </div>
          <div>
            <p className="text-secondary text-sm">{reportType} Transactions</p>
            <h2 style={{ fontSize: '24px', margin: 0 }}>{filteredData.length}</h2>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex gap-4 items-center" style={{ marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px' }}>
          <div className="flex items-center gap-2">
            <Calendar size={18} color="var(--color-text-secondary)" />
            <span style={{ fontWeight: 600 }}>Report Period:</span>
          </div>
          <div className="flex gap-2">
             <button 
                className={`btn ${reportType === 'Daily' ? 'btn-primary' : 'btn-ghost'}`} 
                onClick={() => setReportType('Daily')}
             >
               Today's Sales
             </button>
             <button 
                className={`btn ${reportType === 'Monthly' ? 'btn-primary' : 'btn-ghost'}`} 
                onClick={() => setReportType('Monthly')}
             >
               This Month's Sales
             </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Date & Time</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Transaction Ref</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Payment Mode</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500, textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No sales recorded for the selected period.
                  </td>
                </tr>
              ) : (
                filteredData.map(record => (
                  <tr key={record.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '16px' }}>{new Date(record.date).toLocaleString()}</td>
                    <td style={{ padding: '16px', fontWeight: 500 }}>{record.description || 'N/A'}</td>
                    <td style={{ padding: '16px' }}><span className="badge badge-success">{record.paymentMode || 'CASH'}</span></td>
                    <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600, color: 'var(--color-success)' }}>
                      + ₹{record.amount.toFixed(2)}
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
