import React, { useState, useEffect } from 'react';
import { fetchCustomers, deleteCustomer } from '../../services/api';
import CustomerModal from './CustomerModal';

const CustomerTab = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchCustomers();
      setCustomers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this customer?')) {
      try {
        await deleteCustomer(id);
        loadData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="tab-content">
      <div className="header">
        <h2 className="title">Customers</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>+ Add Customer</button>
      </div>

      {loading ? <p>Loading...</p> : customers.length === 0 ? <p>No customers found.</p> : (
        <div className="grid">
          {customers.map(c => (
            <div key={c.id} className="card">
              <div className="card-header">
                <h3 className="card-title">{c.full_name}</h3>
              </div>
              <div className="card-body" style={{ marginTop: '1rem' }}>
                <p><strong>Email:</strong> {c.email}</p>
                <p><strong>Phone:</strong> {c.phone_number || 'N/A'}</p>
              </div>
              <div className="card-actions">
                <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <CustomerModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={loadData}
      />
    </div>
  );
};

export default CustomerTab;
