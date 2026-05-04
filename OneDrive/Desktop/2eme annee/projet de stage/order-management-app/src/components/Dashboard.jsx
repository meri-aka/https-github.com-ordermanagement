import React from 'react';

function Dashboard({ orders }) {
  const totalOrders = orders.length;
  const totalAmount = orders.reduce((sum, order) => sum + (parseFloat(order.amount) || 0), 0);
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const completedOrders = orders.filter(order => order.status === 'completed').length;

  return (
    <div className="dashboard">
      <h3> Dashboard</h3>
      <div className="stats">
        <div className="stat-card">
          <h4>Total Orders</h4>
          <div className="stat-number">{totalOrders}</div>
        </div>
        <div className="stat-card">
          <h4>Total Amount</h4>
          <div className="stat-number">DH{totalAmount.toFixed(2)}</div>
        </div>
        <div className="stat-card">
          <h4>Pending Orders</h4>
          <div className="stat-number">{pendingOrders}</div>
        </div>
        <div className="stat-card">
          <h4>Completed Orders</h4>
          <div className="stat-number">{completedOrders}</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;