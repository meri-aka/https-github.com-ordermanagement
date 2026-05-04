import React, { useState, useEffect } from 'react';

function OrderForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    customerName: '',
    product: '',
    quantity: 1,
    amount: '',
    status: 'pending',
    notes: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.product || !formData.amount) {
      alert('Please fill in all required fields');
      return;
    }
    onSubmit(formData);
    setFormData({
      customerName: '',
      product: '',
      quantity: 1,
      amount: '',
      status: 'pending',
      notes: ''
    });
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h3>{initialData ? 'Edit Order' : 'New Order'}</h3>
      
      <div className="form-group">
        <label>Customer Name *</label>
        <input
          type="text"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label>Product *</label>
        <input
          type="text"
          name="product"
          value={formData.product}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          min="1"
        />
      </div>
      
      <div className="form-group">
        <label>Amount (DH) *</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          step="0.01"
          required
        />
      </div>
      
      <div className="form-group">
        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      
      <div className="form-group">
        <label>Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
        />
      </div>
      
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {initialData ? 'Update Order' : 'Create Order'}
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
