import React from 'react';

const ItemCard = ({ item, onEdit, onDelete }) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{item.name}</h3>
        {item.category && <span className="card-category">{item.category}</span>}
      </div>
      
      <div className="card-body">
        <p className="card-description">
          {item.description || 'No description provided.'}
        </p>
      </div>

      <div className="card-stats">
        <div className="stat">
          <span className="stat-label">Quantity</span>
          <span className="stat-value">{item.quantity}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Price</span>
          <span className="stat-value">${item.price.toFixed(2)}</span>
        </div>
      </div>

      <div className="card-actions">
        <button className="btn btn-icon" onClick={() => onEdit(item)} title="Edit Item">
          ✎ Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(item.id)} title="Delete Item">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ItemCard;
