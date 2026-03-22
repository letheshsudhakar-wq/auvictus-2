import { create } from 'zustand';
import type { Product } from '../types';

interface InventoryState {
  categories: { id: string; name: string; count: number; image?: string }[];
  products: Product[];
  
  // Actions
  addCategory: (name: string, image?: string) => void;
  deleteCategory: (id: string) => void;
  
  addProduct: (product: Omit<Product, 'id' | 'status'>) => void;
  updateProduct: (id: string, product: Omit<Product, 'id' | 'status'>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, qty: number) => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  categories: [
    { id: '1', name: 'Groceries', count: 0 },
    { id: '2', name: 'Beverages', count: 0 },
  ],
  products: [],
  
  addCategory: (name, image) => set((state) => ({
    categories: [...state.categories, { id: Date.now().toString(), name, count: 0, image }]
  })),
  
  deleteCategory: (id) => set((state) => ({
    categories: state.categories.filter(c => c.id !== id)
  })),
  
  addProduct: (product) => set((state) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      status: product.stock <= 0 ? 'Out' : product.stock <= product.lowStockAlert ? 'Low' : 'In Stock'
    };
    
    // Update category count
    const updatedCategories = state.categories.map(c => 
      c.name === product.category ? { ...c, count: c.count + 1 } : c
    );
    
    return {
      products: [...state.products, newProduct],
      categories: updatedCategories
    };
  }),

  updateProduct: (id, product) => set((state) => {
    const oldProduct = state.products.find(p => p.id === id);
    if (!oldProduct) return state;

    const newStock = product.stock;
    const status: Product['status'] = newStock <= 0 ? 'Out' : newStock <= product.lowStockAlert ? 'Low' : 'In Stock';

    const updatedProducts = state.products.map(p => 
      p.id === id ? { ...product, id, status } : p
    );

    let updatedCategories = state.categories;
    // If category changed, update counts
    if (oldProduct.category !== product.category) {
       updatedCategories = state.categories.map(c => {
         if (c.name === oldProduct.category) return { ...c, count: Math.max(0, c.count - 1) };
         if (c.name === product.category) return { ...c, count: c.count + 1 };
         return c;
       });
    }

    return { products: updatedProducts, categories: updatedCategories };
  }),
  
  deleteProduct: (id) => set((state) => {
    const prod = state.products.find(p => p.id === id);
    if (!prod) return state;
    
    return {
      products: state.products.filter(p => p.id !== id),
      categories: state.categories.map(c => 
        c.name === prod.category ? { ...c, count: Math.max(0, c.count - 1) } : c
      )
    };
  }),
  
  updateStock: (id, qty) => set((state) => ({
    products: state.products.map(p => {
      if (p.id === id) {
        const newStock = Math.max(0, p.stock + qty);
        return {
          ...p,
          stock: newStock,
          status: newStock <= 0 ? 'Out' : newStock <= p.lowStockAlert ? 'Low' : 'In Stock'
        };
      }
      return p;
    })
  }))
}));
