import React, { useState } from 'react';
import BarcodeComponent from 'react-barcode';
import { useInventoryStore } from '../store/useInventoryStore';
import { Printer } from 'lucide-react';

export const Barcode: React.FC = () => {
  const { products } = useInventoryStore();
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.id || '');
  
  const productInfo = products.find(p => p.id === selectedProduct);

  const printBarcodes = () => {
    window.print();
  };

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>Barcode Generator</h1>
      
      <div className="grid grid-cols-2 gap-6" style={{ alignItems: 'flex-start' }}>
        <div className="card">
          <h2 style={{ marginBottom: '24px' }}>Label Configuration</h2>
          
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label">Select Product</label>
            <select className="form-input" value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}>
              <option value="">-- Choose Product --</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
              ))}
            </select>
          </div>
          
          {selectedProduct && productInfo && (
            <div style={{ padding: '24px', background: 'var(--color-bg)', borderRadius: '8px', border: '1px solid var(--color-border)', textAlign: 'center' }}>
               <h3 style={{ marginBottom: '8px' }}>{productInfo.name}</h3>
               <p style={{ color: 'var(--color-text-secondary)', marginBottom: '16px' }}>MRP: ₹{productInfo.mrp} | Sell Price: ₹{productInfo.price}</p>
               
               <div style={{ display: 'inline-block', background: 'white', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                 {/* react-barcode requires strict typing - using string for value */}
                 <BarcodeComponent value={productInfo.sku} format="CODE128" width={2} height={60} displayValue={true} />
               </div>
               
               <div>
                  <button className="btn btn-primary w-full" onClick={printBarcodes}>
                    <Printer size={18} /> Print Barcode Label
                  </button>
               </div>
            </div>
          )}
          
          {!selectedProduct && (
             <p className="text-secondary">Please add products in Inventory to generate barcodes.</p>
          )}
        </div>
        
        <div className="card">
          <h2 style={{ marginBottom: '24px' }}>Bulk Print (A4 Sheet)</h2>
          <p className="text-secondary" style={{ marginBottom: '16px' }}>
            Select multiple items from inventory to print an A4 sheet of label stickers.
          </p>
          <button className="btn btn-outline" disabled={products.length === 0}>
            Select Items for Bulk Print
          </button>
        </div>
      </div>
    </div>
  );
};
