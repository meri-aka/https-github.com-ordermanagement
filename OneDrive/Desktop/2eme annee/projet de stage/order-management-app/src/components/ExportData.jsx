import React from 'react';

function ExportData({ onExportCSV, orders }) {
  const exportToJSON = () => {
    const dataStr = JSON.stringify(orders, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportToPDF = () => {
    // Create a simple HTML report for PDF printing
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Orders Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .header { text-align: center; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Orders Report</h1>
            <p>Generated: ${new Date().toLocaleString()}</p>
            <p>Total Orders: ${orders.length}</p>
          </div>
          <table>
            <thead>
              <tr><th>Order #</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${orders.map(order => `
                <tr>
                  <td>${order.orderNumber}</td>
                  <td>${order.customerName}</td>
                  <td>${order.product}</td>
                  <td>$${order.totalAmount}</td>
                  <td>${order.status}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="export-card">
      <h3> Export Data</h3>
      <div className="export-buttons">
        <button className="btn-secondary" onClick={onExportCSV}>
           Export CSV
        </button>
        <button className="btn-secondary" onClick={exportToJSON}>
           Export JSON
        </button>
        <button className="btn-secondary" onClick={exportToPDF}>
           Print Report
        </button>
      </div>
    </div>
  );
}

export default ExportData;