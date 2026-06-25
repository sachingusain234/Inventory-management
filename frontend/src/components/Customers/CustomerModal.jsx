import React, { useState } from 'react';
import { createCustomer } from '../../services/api';

const CustomerModal = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({ full_name: '', email: '', phone_number: '' });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCustomer(formData);
      setFormData({ full_name: '', email: '', phone_number: '' });
      onSuccess();
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add Customer</h2>
        <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-control" type="text" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input className="form-control" type="text" value={formData.phone_number} onChange={e => setFormData({...formData, phone_number: e.target.value})} />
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

export default CustomerModal;
