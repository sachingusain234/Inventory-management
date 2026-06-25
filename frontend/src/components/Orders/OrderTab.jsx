import React, { useState, useEffect } from 'react';
import { fetchOrders, deleteOrder } from '../../services/api';
import OrderModal from './OrderModal';

const OrderTab = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrders(data);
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
    if (window.confirm('Cancel this order?')) {
      try {
        await deleteOrder(id);
        loadData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="tab-content">
      <div className="header">
        <h2 className="title">Orders</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>+ Create Order</button>
      </div>

      {loading ? <p>Loading...</p> : orders.length === 0 ? <p>No orders found.</p> : (
        <div className="grid">
          {orders.map(o => (
            <div key={o.id} className="card">
              <div className="card-header">
                <h3 className="card-title">Order #{o.id}</h3>
                <span className="card-category">Customer #{o.customer_id}</span>
              </div>
              <div className="card-body">
                <p>Items: {o.items.length}</p>
                <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}>
                  {o.items.map((item, idx) => (
                    <li key={idx}>Product ID: {item.product_id} x {item.quantity}</li>
                  ))}
                </ul>
              </div>
              <div className="card-stats" style={{ marginTop: '1rem' }}>
                <div className="stat">
                  <span className="stat-label">Total Amount</span>
                  <span className="stat-value">${o.total_amount.toFixed(2)}</span>
                </div>
              </div>
              <div className="card-actions">
                <button className="btn btn-danger" onClick={() => handleDelete(o.id)}>Cancel Order</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={loadData}
      />
    </div>
  );
};

export default OrderTab;
