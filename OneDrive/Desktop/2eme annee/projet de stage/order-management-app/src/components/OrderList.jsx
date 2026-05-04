import React, { useState } from 'react';

function OrderList({ orders, onEdit, onDelete, onDuplicate, onViewDetails, onBulkDelete }) {
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectOrder = (id) => {
    setSelectedOrders(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(orders.map(o => o.id));
    }
    setSelectAll(!selectAll);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'completed': return 'status-completed';
      default: return '';
    }
  };

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📦</div>
        <p>No orders found</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Create Your First Order
        </button>
      </div>
    );
  }

  return (
    <>
      {selectedOrders.length > 0 && (
        <div className="bulk-actions-bar">
          <span>{selectedOrders.length} orders selected</span>
          <button className="btn-danger" onClick={() => onBulkDelete(selectedOrders)}>
            🗑️ Delete Selected
          </button>
          <button className="btn-secondary" onClick={() => setSelectedOrders([])}>
            Cancel
          </button>
        </div>
      )}
      
      <div className="order-list">
        <div className="order-list-header">
          <input 
            type="checkbox" 
            checked={selectAll}
            onChange={handleSelectAll}
          />
          <span>Select All</span>
        </div>
        
        {orders.map(order => (
          <div key={order.id} className="order-item">
            <div className="order-header">
              <div className="order-info">
                <input 
                  type="checkbox" 
                  checked={selectedOrders.includes(order.id)}
                  onChange={() => handleSelectOrder(order.id)}
                />
                <div>
                  <h3>{order.customerName}</h3>
                  <div className="order-id">{order.orderNumber}</div>
                </div>
              </div>
              <div className="order-actions">
                <button 
                  className="btn-view"
                  onClick={() => onViewDetails(order)}
                >
                  👁️ View
                </button>
                <button 
                  className="btn-edit"
                  onClick={() => onEdit(order)}
                >
                  ✏️ Edit
                </button>
                <button 
                  className="btn-duplicate"
                  onClick={() => onDuplicate(order)}
                >
                  📋 Duplicate
                </button>
                <button 
                  className="btn-danger"
                  onClick={() => onDelete(order.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
            
            <div className="order-details">
              <div><strong>Product:</strong> {order.product}</div>
              <div><strong>Quantity:</strong> {order.quantity}</div>
              <div><strong>Amount:</strong> DH{Number(order.amount).toFixed(2)}</div>
              <div><strong>Total:</strong> DH{Number(order.totalAmount || (parseFloat(order.amount) * order.quantity)).toFixed(2)}</div>
              <div><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</div>
            </div>
            
            <div>
              <span className={`order-status ${getStatusClass(order.status)}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default OrderList;