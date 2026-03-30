import { create } from 'zustand';
import { collection, doc, setDoc, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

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
  
  initFinance: () => Promise<void>;
  
  // Actions
  addCashFlow: (entry: Omit<CashFlowEntry, 'id' | 'date'>) => Promise<void>;
  recordGST: (entry: Omit<GSTEntry, 'id'>) => Promise<void>;
}

export const useFinanceStore = create<FinanceState>((set) => ({
  cashFlow: [],
  gstRecords: [],
  
  initFinance: async () => {
    try {
      const cashFlowSnap = await getDocs(collection(db, 'cashFlow'));
      const cashFlow = cashFlowSnap.docs.map((d: any) => d.data() as CashFlowEntry);
      
      const gstSnap = await getDocs(collection(db, 'gstRecords'));
      const gstRecords = gstSnap.docs.map((d: any) => d.data() as GSTEntry);
      
      // Sort them by date descending
      cashFlow.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      set({ cashFlow, gstRecords });
    } catch (error) {
       console.error("Error fetching finance records", error);
    }
  },
  
  addCashFlow: async (entry) => {
    const id = Date.now().toString();
    const newEntry: CashFlowEntry = {
      ...entry,
      id,
      date: new Date().toISOString()
    };
    try {
      await setDoc(doc(db, 'cashFlow', id), newEntry);
      set((state) => ({
        cashFlow: [newEntry, ...state.cashFlow]
      }));
    } catch (error) {
      console.error("Error adding cashflow", error);
    }
  },
  
  recordGST: async (entry) => {
    const id = Date.now().toString();
    const newEntry: GSTEntry = { ...entry, id };
    try {
      await setDoc(doc(db, 'gstRecords', id), newEntry);
      set((state) => ({
        gstRecords: [newEntry, ...state.gstRecords]
      }));
    } catch (error) {
      console.error("Error recording GST", error);
    }
  }
}));
