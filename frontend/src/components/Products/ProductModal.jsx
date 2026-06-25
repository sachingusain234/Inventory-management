import React, { useState, useEffect } from 'react';
import { createProduct, updateProduct } from '../../services/api';

const ProductModal = ({ isOpen, onClose, onSuccess, initialData }) => {
  const [formData, setFormData] = useState({ name: '', sku: '', price: 0, quantity_in_stock: 0 });

  useEffect(() => {
    if (initialData) setFormData(initialData);
    else setFormData({ name: '', sku: '', price: 0, quantity_in_stock: 0 });
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData) await updateProduct(initialData.id, formData);
      else await createProduct(formData);
      onSuccess();
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{initialData ? 'Edit Product' : 'Add Product'}</h2>
        <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input className="form-control" type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">SKU</label>
            <input className="form-control" type="text" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Price</label>
            <input className="form-control" type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value) || 0})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Quantity</label>
            <input className="form-control" type="number" value={formData.quantity_in_stock} onChange={e => setFormData({...formData, quantity_in_stock: parseInt(e.target.value) || 0})} required />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-icon" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
