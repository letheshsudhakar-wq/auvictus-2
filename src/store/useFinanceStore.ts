import { create } from 'zustand';

export interface CashFlowEntry {
  id: string;
  date: string;
  type: 'IN' | 'OUT';
  amount: number;
  category: string;
  description: string;
  paymentMode: string;
}

export interface GSTEntry {
  id: string;
  billNo: string;
  date: string;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalGst: number;
  type: 'B2B' | 'B2C';
}

interface FinanceState {
  cashFlow: CashFlowEntry[];
  gstRecords: GSTEntry[];
  
  // Actions
  addCashFlow: (entry: Omit<CashFlowEntry, 'id' | 'date'>) => void;
  recordGST: (entry: Omit<GSTEntry, 'id'>) => void;
}

export const useFinanceStore = create<FinanceState>((set) => ({
  cashFlow: [
    { id: '1', date: new Date().toISOString(), type: 'IN', amount: 50000, category: 'Opening Balance', description: 'Initial Day Balance', paymentMode: 'CASH' }
  ],
  gstRecords: [],
  
  addCashFlow: (entry) => set((state) => ({
    cashFlow: [
      { ...entry, id: Date.now().toString(), date: new Date().toISOString() },
      ...state.cashFlow
    ]
  })),
  
  recordGST: (entry) => set((state) => ({
    gstRecords: [
      { ...entry, id: Date.now().toString() },
      ...state.gstRecords
    ]
  }))
}));
