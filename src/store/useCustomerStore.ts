import { create } from 'zustand';
import { collection, doc, setDoc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface Customer {
  id: string;
  phone: string;
  name?: string;
  totalSpent: number;
  visits: number;
  lastVisit: string;
}

interface CustomerState {
  customers: Customer[];
  initCustomers: () => Promise<void>;
  logPurchase: (phone: string, amount: number) => Promise<void>;
}

export const useCustomerStore = create<CustomerState>((set, get) => ({
  customers: [],
  
  initCustomers: async () => {
    try {
      const snap = await getDocs(collection(db, 'customers'));
      const customers = snap.docs.map((d: any) => d.data() as Customer);
      set({ customers });
    } catch (error) {
      console.error("Error fetching customers", error);
    }
  },

  logPurchase: async (phone, amount) => {
    const existing = get().customers.find(c => c.phone === phone);
    const now = new Date().toISOString();
    
    try {
      if (existing) {
        const updated = {
          ...existing,
          totalSpent: existing.totalSpent + amount,
          visits: existing.visits + 1,
          lastVisit: now
        };
        await updateDoc(doc(db, 'customers', existing.id), updated as any);
        
        set((state) => ({
          customers: state.customers.map(c => c.phone === phone ? updated : c)
        }));
      } else {
        const id = Date.now().toString();
        const newCustomer: Customer = {
          id,
          phone,
          totalSpent: amount,
          visits: 1,
          lastVisit: now
        };
        await setDoc(doc(db, 'customers', id), newCustomer);
        
        set((state) => ({
          customers: [...state.customers, newCustomer]
        }));
      }
    } catch (error) {
      console.error("Error logging customer purchase", error);
    }
  }
}));
