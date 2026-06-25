import React, { useState } from 'react';
import ProductTab from './components/Products/ProductTab';
import CustomerTab from './components/Customers/CustomerTab';
import OrderTab from './components/Orders/OrderTab';

function App() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Inventory OS</h2>
        </div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
            📦 Products
          </button>
          <button className={`nav-item ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}>
            👥 Customers
          </button>
          <button className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
            🛒 Orders
          </button>
        </nav>
      </aside>
      
      <main className="main-content">
        <div className="container">
          {activeTab === 'products' && <ProductTab />}
          {activeTab === 'customers' && <CustomerTab />}
          {activeTab === 'orders' && <OrderTab />}
        </div>
      </main>
    </div>
  );
}

export default App;
