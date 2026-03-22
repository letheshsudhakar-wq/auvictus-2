import { create } from 'zustand';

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
  logPurchase: (phone: string, amount: number) => void;
}

export const useCustomerStore = create<CustomerState>((set) => ({
  customers: [],
  logPurchase: (phone, amount) => set((state) => {
    const existing = state.customers.find(c => c.phone === phone);
    const now = new Date().toISOString();
    
    if (existing) {
      return {
        customers: state.customers.map(c => c.phone === phone ? {
          ...c,
          totalSpent: c.totalSpent + amount,
          visits: c.visits + 1,
          lastVisit: now
        } : c)
      };
    } else {
      return {
        customers: [...state.customers, {
          id: Date.now().toString(),
          phone,
          totalSpent: amount,
          visits: 1,
          lastVisit: now
        }]
      };
    }
  })
}));
