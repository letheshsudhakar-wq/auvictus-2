import React, { useState } from 'react';
import { Tags, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { useInventoryStore } from '../store/useInventoryStore';

export const Categories: React.FC = () => {
  const { categories, addCategory, deleteCategory } = useInventoryStore();
  const [newCatName, setNewCatName] = useState('');
  const [newCatImage, setNewCatImage] = useState<string>('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewCatImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCatName.trim()) {
      addCategory(newCatName.trim(), newCatImage);
      setNewCatName('');
      setNewCatImage('');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <h1>Categories</h1>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '16px' }}>Add New Category</h3>
        <form onSubmit={handleAdd} className="flex gap-4">
          <input 
            type="text" 
            className="form-input" 
            style={{ flex: 1, maxWidth: '400px' }}
            placeholder="e.g., Electronics, Bakery..."
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
          />
          <div style={{ position: 'relative' }}>
            <label className="btn btn-outline" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ImageIcon size={18} /> {newCatImage ? 'Image Added' : 'Add Image'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
            </label>
          </div>
          <button type="submit" className="btn btn-primary" disabled={!newCatName.trim()}>
            <Plus size={18} /> Add Category
          </button>
        </form>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {categories.map(cat => (
          <div key={cat.id} className="card flex items-center justify-between" style={{ padding: '20px' }}>
            <div className="flex items-center gap-4">
              <div style={{ 
                width: '48px', height: '48px', 
                borderRadius: '12px', 
                background: cat.image ? `url(${cat.image}) center/cover` : 'rgba(15, 52, 96, 0.1)', 
                color: 'var(--color-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {!cat.image && <Tags size={24} />}
              </div>
              <div>
                <h3 style={{ fontSize: '16px', margin: 0 }}>{cat.name}</h3>
                <span className="text-secondary text-sm">{cat.count} items</span>
              </div>
            </div>
            
            <button 
              className="icon-btn" 
              style={{ color: 'var(--color-danger)' }}
              onClick={() => deleteCategory(cat.id)}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {categories.length === 0 && (
          <p className="text-secondary">No categories created yet.</p>
        )}
      </div>
    </div>
  );
};
