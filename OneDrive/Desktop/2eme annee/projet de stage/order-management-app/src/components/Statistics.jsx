import React, { useState } from 'react';

function Statistics({ orders, generateReport }) {
  const [showReport, setShowReport] = useState(false);
  const [report, setReport] = useState(null);

  const totalRevenue = orders.reduce((sum, order) => sum + (parseFloat(order.totalAmount) || 0), 0);
  const averageOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
  const uniqueCustomers = new Set(orders.map(o => o.customerName)).size;
  const uniqueProducts = new Set(orders.map(o => o.product)).size;

  const handleGenerateReport = () => {
    const newReport = generateReport();
    setReport(newReport);
    setShowReport(true);
  };

  return (
    <div className="statistics-card">
      <h3> Advanced Statistics</h3>
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Unique Customers</span>
          <span className="stat-value">{uniqueCustomers}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Unique Products</span>
          <span className="stat-value">{uniqueProducts}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg Order Value</span>
          <span className="stat-value">DH{averageOrderValue.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Items Sold</span>
          <span className="stat-value">{orders.reduce((sum, o) => sum + o.quantity, 0)}</span>
        </div>
      </div>
      <button className="btn-secondary" onClick={handleGenerateReport}>
         Generate Detailed Report
      </button>
      
      {showReport && report && (
        <div className="report-modal">
          <div className="report-content">
            <h3>Order Report</h3>
            <p>Generated: {new Date(report.generatedAt).toLocaleString()}</p>
            <div className="report-section">
              <h4>Summary</h4>
              <p>Total Orders: {report.summary.totalOrders}</p>
              <p>Total Revenue: DH{report.summary.totalRevenue.toFixed(2)}</p>
              <p>Average Order: DH{report.summary.averageOrderValue.toFixed(2)}</p>
            </div>
            <div className="report-section">
              <h4>Top Products</h4>
              {report.topProducts.map((product, idx) => (
                <p key={idx}>{idx + 1}. {product.product} - DH{product.revenue.toFixed(2)}</p>
              ))}
            </div>
            <button onClick={() => setShowReport(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Statistics;