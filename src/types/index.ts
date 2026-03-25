export type Role = 'Owner' | 'Manager' | 'Cashier' | 'Accountant';

export interface User {
  id: string;
  name: string;
  role: Role;
  merchantId?: string;
  shopName: string;
  shopAddress?: string;
  businessCategory: string;
  paymentStatus?: 'pending' | 'approved';
  planType?: string;
  planExpiry?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  sku: string;
  mrp: number;
  price: number;
  gst: 0 | 5 | 12 | 18 | 28;
  unit: 'kg' | 'g' | 'litre' | 'ml' | 'pcs' | 'box' | 'pack';
  stock: number;
  lowStockAlert: number;
  image?: string;
  status: 'In Stock' | 'Low' | 'Out';
}

export interface CartItem extends Product {
  cartQuantity: number;
  discount: number;
}

export interface Transaction {
  id: string;
  billNo: string;
  date: string;
  time: string;
  customerPhone?: string;
  items: CartItem[];
  subtotal: number;
  gstTotal: number;
  discountTotal: number;
  total: number;
  paymentMode: 'CASH' | 'UPI' | 'CARD' | 'WALLET';
  status: 'COMPLETED' | 'REFUNDED' | 'CANCELLED';
}
