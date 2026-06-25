import React, { useState, useEffect } from 'react';
import { createOrder, fetchCustomers, fetchProducts } from '../../services/api';

const OrderModal = ({ isOpen, onClose, onSuccess }) => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    customer_id: '',
    items: [],
    total_amount: 0
  });

  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  useEffect(() => {
    if (isOpen) {
      fetchCustomers().then(setCustomers);
      fetchProducts().then(setProducts);
      setFormData({ customer_id: '', items: [], total_amount: 0 });
      setSelectedProduct('');
      setSelectedQuantity(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    if (!selectedProduct || selectedQuantity < 1) return;
    const prod = products.find(p => p.id === parseInt(selectedProduct));
    if (!prod) return;

    const newItem = { product_id: prod.id, quantity: selectedQuantity };
    const newItems = [...formData.items, newItem];
    
    // Auto calculate total
    let total = 0;
    newItems.forEach(item => {
      const p = products.find(x => x.id === item.product_id);
      if (p) total += p.price * item.quantity;
    });

    setFormData({ ...formData, items: newItems, total_amount: total });
    setSelectedProduct('');
    setSelectedQuantity(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customer_id || formData.items.length === 0) {
      alert("Please select a customer and add at least one item.");
      return;
    }
    
    try {
      await createOrder({
        customer_id: parseInt(formData.customer_id),
        items: formData.items,
        total_amount: formData.total_amount
      });
      onSuccess();
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '600px' }}>
        <h2>Create Order</h2>
        <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Customer</label>
            <select className="form-control" value={formData.customer_id} onChange={e => setFormData({...formData, customer_id: e.target.value})} required>
              <option value="">Select Customer...</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.full_name} ({c.email})</option>)}
            </select>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', margin: '1.5rem 0', paddingTop: '1rem' }}>
            <label className="form-label">Add Items</label>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <select className="form-control" value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)} style={{ flex: 2 }}>
                <option value="">Select Product...</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} - ${p.price}</option>)}
              </select>
              <input type="number" min="1" className="form-control" value={selectedQuantity} onChange={e => setSelectedQuantity(parseInt(e.target.value)||1)} style={{ flex: 1 }} />
              <button type="button" className="btn btn-primary" onClick={handleAddItem}>Add</button>
            </div>

            {formData.items.length > 0 && (
              <ul style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                {formData.items.map((it, idx) => {
                  const p = products.find(x => x.id === it.product_id);
                  return <li key={idx}>{p?.name} x {it.quantity}</li>
                })}
              </ul>
            )}
            
            <div className="form-group">
              <label className="form-label">Total Amount ($)</label>
              <input className="form-control" type="number" step="0.01" value={formData.total_amount} onChange={e => setFormData({...formData, total_amount: parseFloat(e.target.value) || 0})} required />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-icon" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Create Order</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
