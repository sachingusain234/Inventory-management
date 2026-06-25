import React, { useState, useEffect } from 'react';
import { fetchProducts, deleteProduct } from '../../services/api';
import ProductModal from './ProductModal';

const ProductTab = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data);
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
    if (window.confirm('Delete this product?')) {
      try {
        await deleteProduct(id);
        loadData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const openModal = (product = null) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="tab-content">
      <div className="header">
        <h2 className="title">Products</h2>
        <button className="btn btn-primary" onClick={() => openModal()}>+ Add Product</button>
      </div>

      {loading ? <p>Loading...</p> : products.length === 0 ? <p>No products found.</p> : (
        <div className="grid">
          {products.map(p => (
            <div key={p.id} className="card">
              <div className="card-header">
                <h3 className="card-title">{p.name}</h3>
                <span className="card-category">SKU: {p.sku}</span>
              </div>
              <div className="card-stats">
                <div className="stat">
                  <span className="stat-label">Stock</span>
                  <span className="stat-value">{p.quantity_in_stock}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Price</span>
                  <span className="stat-value">${p.price.toFixed(2)}</span>
                </div>
              </div>
              <div className="card-actions">
                <button className="btn btn-icon" onClick={() => openModal(p)}>Edit</button>
                <button className="btn btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialData={editingProduct}
        onSuccess={loadData}
      />
    </div>
  );
};

export default ProductTab;
