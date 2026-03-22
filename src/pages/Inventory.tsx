import React, { useState } from 'react';
import { Package, Plus, Trash2, Search, Filter, Edit2, Image as ImageIcon } from 'lucide-react';
import { useInventoryStore } from '../store/useInventoryStore';
import type { Product } from '../types';

export const Inventory: React.FC = () => {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useInventoryStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const initialFormData = {
    name: '',
    category: categories[0]?.name || '',
    sku: '',
    mrp: 0,
    price: 0,
    gst: 5 as Product['gst'],
    unit: 'pcs' as Product['unit'],
    stock: 0,
    lowStockAlert: 10,
    image: undefined as string | undefined
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, image: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'number' ? Number(value) : value 
    }));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateProduct(editingId, formData as Omit<Product, 'id' | 'status'>);
    } else {
      addProduct(formData as Omit<Product, 'id' | 'status'>);
    }
    setShowForm(false);
    setEditingId(null);
    setFormData(initialFormData);
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      category: product.category,
      sku: product.sku,
      mrp: product.mrp,
      price: product.price,
      gst: product.gst,
      unit: product.unit,
      stock: product.stock,
      lowStockAlert: product.lowStockAlert,
      image: product.image
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialFormData);
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <h1>Inventory / Items</h1>
        <button className="btn btn-primary" onClick={showForm ? handleCloseForm : () => setShowForm(true)}>
          <Plus size={18} /> {showForm ? 'Close Form' : 'Add Item'}
        </button>
      </div>

      {showForm && (
        <div className="card fade-in" style={{ marginBottom: '24px' }}>
          <h2 style={{ marginBottom: '24px' }}>{editingId ? 'Edit Item' : 'Add New Item'}</h2>
          <form onSubmit={handleAdd} className="grid grid-cols-3 gap-6">
            <div className="form-group">
              <label className="form-label">Item Name <span className="text-danger">*</span></label>
              <input required type="text" name="name" className="form-input" value={formData.name} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select required name="category" className="form-input" value={formData.category} onChange={handleInputChange}>
                <option value="">Select Category</option>
                {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Barcode / SKU</label>
              <input required type="text" name="sku" className="form-input" value={formData.sku} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Purchase Price (MRP)</label>
              <input required type="number" min="0" name="mrp" className="form-input" value={formData.mrp} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Selling Price</label>
              <input required type="number" min="0" name="price" className="form-input" value={formData.price} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label className="form-label">GST Slab</label>
              <select name="gst" className="form-input" value={formData.gst} onChange={handleInputChange}>
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="28">28%</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Unit Type</label>
              <select name="unit" className="form-input" value={formData.unit} onChange={handleInputChange}>
                <option value="pcs">Pcs</option>
                <option value="kg">Kg</option>
                <option value="litre">Litre</option>
                <option value="box">Box</option>
                <option value="pack">Pack</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Current Stock</label>
              <input required type="number" min="0" name="stock" className="form-input" value={formData.stock} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Low Stock Alert</label>
              <input required type="number" min="0" name="lowStockAlert" className="form-input" value={formData.lowStockAlert} onChange={handleInputChange} />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <div>
                <label className="btn btn-outline" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                   <ImageIcon size={18} /> {formData.image ? 'Change Item Image' : 'Upload Item Image'}
                   <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
                </label>
                {formData.image && <span className="text-success text-sm ml-2">Image attached!</span>}
              </div>
              <button type="submit" className="btn btn-accent" style={{ padding: '12px 32px' }}>
                {editingId ? 'Save Changes' : 'Save Item'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} />
            <input type="text" placeholder="Search items..." className="search-input" />
          </div>
          <button className="btn btn-outline">
            <Filter size={18} /> Filters
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Name</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>SKU</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Stock</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Price</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Status</th>
                <th style={{ padding: '16px', color: 'var(--color-text-secondary)', fontWeight: 500, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No items in inventory. Add your first item!
                  </td>
                </tr>
              ) : (
                products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border)', transition: 'var(--transition)' }}>
                    <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 500 }}>
                      <div style={{ 
                        width: '40px', height: '40px', borderRadius: '8px', 
                        background: p.image ? `url(${p.image}) center/cover` : 'rgba(15, 52, 96, 0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--color-primary)'
                      }}>
                        {!p.image && <Package size={20} />}
                      </div>
                      {p.name}
                    </td>
                    <td style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>{p.category}</td>
                    <td style={{ padding: '16px', fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>{p.sku}</td>
                    <td style={{ padding: '16px' }}>{p.stock} <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{p.unit}</span></td>
                    <td style={{ padding: '16px', fontWeight: 600 }}>₹{p.price}</td>
                    <td style={{ padding: '16px' }}>
                      <span className={`badge ${p.status === 'In Stock' ? 'badge-success' : p.status === 'Low' ? 'badge-warning' : 'badge-danger'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'right' }}>
                      <button className="icon-btn" style={{ color: 'var(--color-info)' }} onClick={() => handleEdit(p)}>
                        <Edit2 size={18} />
                      </button>
                      <button className="icon-btn" style={{ color: 'var(--color-danger)' }} onClick={() => deleteProduct(p.id)}>
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
