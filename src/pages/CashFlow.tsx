import React, { useState } from 'react';
import { IndianRupee, ArrowUpRight, ArrowDownRight, Activity, Plus } from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { format } from 'date-fns';

export const CashFlow: React.FC = () => {
  const { cashFlow, addCashFlow } = useFinanceStore();
  const [showOpeningForm, setShowOpeningForm] = useState(false);
  const [openingAmount, setOpeningAmount] = useState<number | ''>('');
  const [openingMode, setOpeningMode] = useState('CASH');

  const totalIn = cashFlow.filter(c => c.type === 'IN').reduce((acc, c) => acc + c.amount, 0);
  const totalOut = cashFlow.filter(c => c.type === 'OUT').reduce((acc, c) => acc + c.amount, 0);
  const netBalance = totalIn - totalOut;

  const handleOpeningSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof openingAmount === 'number' && openingAmount > 0) {
      addCashFlow({
        amount: openingAmount,
        type: 'IN',
        category: 'Opening Balance',
        description: 'Manual Internal Transfer',
        paymentMode: openingMode
      });
      setShowOpeningForm(false);
      setOpeningAmount('');
      setOpeningMode('CASH');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0 }}>Cash Flow Statement</h1>
        <button className="btn btn-primary" onClick={() => setShowOpeningForm(!showOpeningForm)}>
           <Plus size={18} /> Add Opening Balance
        </button>
      </div>

      {showOpeningForm && (
        <div className="card fade-in" style={{ marginBottom: '24px' }}>
          <h2 style={{ marginBottom: '16px' }}>Inject Opening Balance</h2>
          <form onSubmit={handleOpeningSubmit} className="flex gap-4 items-end">
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Balance Amount <span className="text-danger">*</span></label>
              <input 
                required 
                type="number" 
                min="1" 
                className="form-input" 
                value={openingAmount} 
                onChange={(e) => setOpeningAmount(Number(e.target.value) || '')} 
                placeholder="e.g. 10000"
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">Transfer Mode</label>
              <select className="form-input" value={openingMode} onChange={(e) => setOpeningMode(e.target.value)}>
                <option value="CASH">Cash in Drawer</option>
                <option value="BANK">Bank Account / UPI</option>
                <option value="CHEQUE">Check / Cheque</option>
              </select>
            </div>
            <div className="form-group">
              <button type="submit" className="btn btn-accent" style={{ height: '42px', padding: '0 32px' }}>
                Confirm Transfer
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6" style={{ marginBottom: '32px' }}>
        <div className="card flex items-center gap-4">
          <div style={{ padding: '16px', borderRadius: '50%', background: 'rgba(15, 52, 96, 0.1)', color: 'var(--color-primary)' }}>
            <IndianRupee size={28} />
          </div>
          <div>
            <p className="text-secondary">Net Balance</p>
            <h2 className="display-number" style={{ fontSize: '32px', color: netBalance >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
              ₹{netBalance.toLocaleString()}
            </h2>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div style={{ padding: '16px', borderRadius: '50%', background: 'rgba(0, 184, 148, 0.1)', color: 'var(--color-success)' }}>
            <ArrowUpRight size={28} />
          </div>
          <div>
            <p className="text-secondary">Total Cash In</p>
            <h2 className="display-number" style={{ fontSize: '32px' }}>₹{totalIn.toLocaleString()}</h2>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div style={{ padding: '16px', borderRadius: '50%', background: 'rgba(255, 71, 87, 0.1)', color: 'var(--color-danger)' }}>
            <ArrowDownRight size={28} />
          </div>
          <div>
            <p className="text-secondary">Total Cash Out</p>
            <h2 className="display-number" style={{ fontSize: '32px' }}>₹{totalOut.toLocaleString()}</h2>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
          <h2>Recent Transactions</h2>
          <button className="btn btn-outline" onClick={() => alert('Add expense flow to be implemented based on POS additions')}>
            <Activity size={18} /> Record Expense
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Date & Time</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Description</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Mode</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500, textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {cashFlow.map(entry => (
                <tr key={entry.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '16px' }}>{format(new Date(entry.date), 'dd MMM yyyy, hh:mm a')}</td>
                  <td style={{ padding: '16px', fontWeight: 500 }}>{entry.description}</td>
                  <td style={{ padding: '16px' }}><span className="badge badge-primary">{entry.category}</span></td>
                  <td style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>{entry.paymentMode}</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600, color: entry.type === 'IN' ? 'var(--color-success)' : 'var(--color-danger)' }}>
                    {entry.type === 'IN' ? '+' : '-'} ₹{entry.amount.toLocaleString()}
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
