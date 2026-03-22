import { create } from 'zustand';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  customerPhone: string;
  paymentMode: 'CASH' | 'UPI' | 'CARD' | 'WALLET';
  
  // Computed
  subtotal: number;
  gstTotal: number;
  discountTotal: number;
  total: number;
  
  // Actions
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setCustomerPhone: (phone: string) => void;
  setPaymentMode: (mode: 'CASH' | 'UPI' | 'CARD' | 'WALLET') => void;
  applyDiscount: (productId: string, discount: number) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  customerPhone: '',
  paymentMode: 'CASH',
  
  subtotal: 0,
  gstTotal: 0,
  discountTotal: 0,
  total: 0,
  
  addItem: (product) => {
    set((state) => {
      const existing = state.items.find(i => i.id === product.id);
      let newItems;
      if (existing) {
        newItems = state.items.map(i => 
          i.id === product.id ? { ...i, cartQuantity: i.cartQuantity + 1 } : i
        );
      } else {
        newItems = [...state.items, { ...product, cartQuantity: 1, discount: 0 }];
      }
      return { items: newItems };
    });
    get().calculateTotals();
  },
  
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter(i => i.id !== productId)
    }));
    get().calculateTotals();
  },
  
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map(i => 
        i.id === productId ? { ...i, cartQuantity: quantity } : i
      )
    }));
    get().calculateTotals();
  },
  
  applyDiscount: (productId, discount) => {
    set((state) => ({
      items: state.items.map(i => 
        i.id === productId ? { ...i, discount } : i
      )
    }));
    get().calculateTotals();
  },
  
  setCustomerPhone: (customerPhone) => set({ customerPhone }),
  
  setPaymentMode: (paymentMode) => set({ paymentMode }),
  
  clearCart: () => set({ items: [], customerPhone: '', subtotal: 0, gstTotal: 0, discountTotal: 0, total: 0 }),
  
  calculateTotals: () => {
    set((state) => {
      let subtotal = 0;
      let gstTotal = 0;
      let discountTotal = 0;
      
      state.items.forEach(item => {
        const itemSubtotal = item.price * item.cartQuantity;
        const itemDiscount = item.discount * item.cartQuantity;
        const afterDiscount = itemSubtotal - itemDiscount;
        const itemGst = (afterDiscount * item.gst) / 100;
        
        subtotal += itemSubtotal;
        discountTotal += itemDiscount;
        gstTotal += itemGst;
      });
      
      return {
        subtotal,
        gstTotal,
        discountTotal,
        total: subtotal - discountTotal + gstTotal
      };
    });
  }
}));
