import { create } from 'zustand';
import type { Product } from '../types';
import { collection, doc, setDoc, deleteDoc, getDocs, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface InventoryState {
  categories: { id: string; name: string; count: number; image?: string }[];
  products: Product[];
  
  // App Init
  initInventory: () => Promise<void>;

  // Actions
  addCategory: (name: string, image?: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  
  addProduct: (product: Omit<Product, 'id' | 'status'>) => Promise<void>;
  updateProduct: (id: string, product: Omit<Product, 'id' | 'status'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  updateStock: (id: string, qty: number) => Promise<void>;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  categories: [],
  products: [],
  
  initInventory: async () => {
    try {
      const categoriesSnap = await getDocs(collection(db, 'categories'));
      const categories = categoriesSnap.docs.map((doc: any) => doc.data() as any);
      
      const productsSnap = await getDocs(collection(db, 'products'));
      const products = productsSnap.docs.map((doc: any) => doc.data() as Product);
      
      set({ categories, products });
    } catch (error) {
      console.error("Error fetching inventory from Firebase", error);
    }
  },

  addCategory: async (name, image) => {
    const id = Date.now().toString();
    const newCategory = { id, name, count: 0, image };
    try {
      await setDoc(doc(db, 'categories', id), newCategory);
      set((state) => ({ categories: [...state.categories, newCategory] }));
    } catch (error) {
      console.error("Error adding category", error);
    }
  },
  
  deleteCategory: async (id) => {
    try {
      await deleteDoc(doc(db, 'categories', id));
      set((state) => ({ categories: state.categories.filter(c => c.id !== id) }));
    } catch (error) {
      console.error("Error deleting category", error);
    }
  },
  
  addProduct: async (product) => {
    const id = Date.now().toString();
    const status: Product['status'] = product.stock <= 0 ? 'Out' : product.stock <= product.lowStockAlert ? 'Low' : 'In Stock';
    const newProduct: Product = { ...product, id, status };
    
    try {
      // We do a batch update to increment category count and add product
      const batch = writeBatch(db);
      
      const productRef = doc(db, 'products', id);
      batch.set(productRef, newProduct);
      
      const categoryToUpdate = get().categories.find(c => c.name === product.category);
      if (categoryToUpdate) {
        const catRef = doc(db, 'categories', categoryToUpdate.id);
        batch.update(catRef, { count: categoryToUpdate.count + 1 });
      }
      
      await batch.commit();

      const updatedCategories = get().categories.map(c => 
        c.name === product.category ? { ...c, count: c.count + 1 } : c
      );
      
      set((state) => ({ products: [...state.products, newProduct], categories: updatedCategories }));
    } catch (error) {
      console.error("Error adding product", error);
    }
  },

  updateProduct: async (id, product) => {
    const oldProduct = get().products.find(p => p.id === id);
    if (!oldProduct) return;

    const newStock = product.stock;
    const status: Product['status'] = newStock <= 0 ? 'Out' : newStock <= product.lowStockAlert ? 'Low' : 'In Stock';
    const updatedProduct = { ...product, id, status };

    try {
      const batch = writeBatch(db);
      const productRef = doc(db, 'products', id);
      batch.update(productRef, updatedProduct as any);
      
      let updatedCategories = get().categories;
      if (oldProduct.category !== product.category) {
         const oldCat = get().categories.find(c => c.name === oldProduct.category);
         const newCat = get().categories.find(c => c.name === product.category);
         
         if (oldCat) {
           batch.update(doc(db, 'categories', oldCat.id), { count: Math.max(0, oldCat.count - 1) });
         }
         if (newCat) {
           batch.update(doc(db, 'categories', newCat.id), { count: newCat.count + 1 });
         }

         updatedCategories = updatedCategories.map(c => {
           if (c.name === oldProduct.category) return { ...c, count: Math.max(0, c.count - 1) };
           if (c.name === product.category) return { ...c, count: c.count + 1 };
           return c;
         });
      }
      
      await batch.commit();

      const updatedProducts = get().products.map(p => p.id === id ? updatedProduct as Product : p);
      set({ products: updatedProducts, categories: updatedCategories });
    } catch (error) {
      console.error("Error updating product", error);
    }
  },
  
  deleteProduct: async (id) => {
    const prod = get().products.find(p => p.id === id);
    if (!prod) return;
    
    try {
      const batch = writeBatch(db);
      batch.delete(doc(db, 'products', id));
      
      const cat = get().categories.find(c => c.name === prod.category);
      if (cat) {
        batch.update(doc(db, 'categories', cat.id), { count: Math.max(0, cat.count - 1) });
      }
      
      await batch.commit();
      
      set((state) => ({
        products: state.products.filter(p => p.id !== id),
        categories: state.categories.map(c => 
          c.name === prod.category ? { ...c, count: Math.max(0, c.count - 1) } : c
        )
      }));
    } catch (error) {
      console.error("Error deleting product", error);
    }
  },
  
  updateStock: async (id, qty) => {
    const p = get().products.find(p => p.id === id);
    if (!p) return;
    
    try {
      const newStock = Math.max(0, p.stock + qty);
      const status = newStock <= 0 ? 'Out' : newStock <= p.lowStockAlert ? 'Low' : 'In Stock';
      
      await updateDoc(doc(db, 'products', id), { stock: newStock, status });
      
      set((state) => ({
        products: state.products.map(prod => prod.id === id ? { ...prod, stock: newStock, status } : prod)
      }));
    } catch (error) {
        console.error("Error updating stock", error);
    }
  }
}));
