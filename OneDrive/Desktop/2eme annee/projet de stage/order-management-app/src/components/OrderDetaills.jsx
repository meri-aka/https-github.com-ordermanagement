import React from 'react';

function OrderDetails({ order, onClose, onEdit }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Order Details</h3>
          <button className="close-btn" onClick={onClose}>✖</button>
        </div>
        
        <div className="order-details-full">
          <div className="detail-row">
            <strong>Order Number:</strong>
            <span>{order.orderNumber}</span>
          </div>
          <div className="detail-row">
            <strong>Customer Name:</strong>
            <span>{order.customerName}</span>
          </div>
          <div className="detail-row">
            <strong>Product:</strong>
            <span>{order.product}</span>
          </div>
          <div className="detail-row">
            <strong>Quantity:</strong>
            <span>{order.quantity}</span>
          </div>
          <div className="detail-row">
            <strong>Unit Price:</strong>
            <span>DH{Number(order.amount).toFixed(2)}</span>
          </div>
          <div className="detail-row">
            <strong>Total Amount:</strong>
            <span className="total-amount">DH{Number(order.totalAmount || (parseFloat(order.amount) * order.quantity)).toFixed(2)}</span>
          </div>
          <div className="detail-row">
            <strong>Status:</strong>
            <span className={`order-status status-${order.status}`}>{order.status}</span>
          </div>
          <div className="detail-row">
            <strong>Order Date:</strong>
            <span>{new Date(order.date).toLocaleString()}</span>
          </div>
          <div className="detail-row">
            <strong>Last Modified:</strong>
            <span>{new Date(order.lastModified || order.date).toLocaleString()}</span>
          </div>
          {order.notes && (
            <div className="detail-row">
              <strong>Notes:</strong>
              <span>{order.notes}</span>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn-edit" onClick={onEdit}>✏️ Edit Order</button>
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;