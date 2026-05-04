import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import OrderList from './components/OrderList';
import OrderForm from './components/OrderForm';
import Statistics from './components/Statistics';
import ExportData from './components/ExportData';
import SearchFilter from './components/SearchFilter';
import Notification from './components/Notification';
import OrderDetails from './components/OrderDetaills';
import Login from './components/Login';
import Register from './components/Register';


function App() {
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [notification, setNotification] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('isAuthenticated') === 'true');

  
  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/orders');
        if (!response.ok) throw new Error('Failed to fetch orders');
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
        showNotification('Failed to load orders from server', 'error');
      
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) setOrders(JSON.parse(savedOrders));
      } finally {
        setIsLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchOrders();
    }

    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, [isAuthenticated]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Add order
  const addOrder = async (order) => {
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      
      if (!response.ok) throw new Error('Failed to create order');
      
      const newOrder = await response.json();
      setOrders([newOrder, ...orders]);
      setShowForm(false);
      showNotification('Order created and saved to database!', 'success');
      return true;
    } catch (error) {
      console.error('Error adding order:', error);
      showNotification('Error saving to database.', 'error');
      return false;
    }
  };

  // Update order
  const updateOrder = async (updatedOrder) => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${updatedOrder.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedOrder)
      });
      
      if (!response.ok) throw new Error('Failed to update order');
      
      const savedOrder = await response.json();
      setOrders(orders.map(o => o.id === savedOrder.id ? savedOrder : o));
      setEditingOrder(null);
      setShowForm(false);
      showNotification('Order updated in database!', 'success');
    } catch (error) {
      console.error('Error updating order:', error);
      showNotification('Failed to update on server', 'error');
    }
  };

  // Delete order
  const deleteOrder = async (id) => {
    const orderToDelete = orders.find(order => order.id === id);
    if (window.confirm(`Are you sure you want to delete order #${orderToDelete?.orderNumber}?`)) {
      try {
        const response = await fetch(`http://localhost:5000/api/orders/${id}`, {
          method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to delete order');
        
        setOrders(orders.filter(order => order.id !== id));
        showNotification('Order deleted from database!', 'warning');
      } catch (error) {
        console.error('Error deleting order:', error);
        showNotification('Failed to delete from server', 'error');
      }
    }
  };

  // Bulk delete
  const bulkDeleteOrders = async (ids) => {
    if (window.confirm(`Delete ${ids.length} orders?`)) {
      try {
        const response = await fetch('http://localhost:5000/api/orders/bulk-delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids })
        });
        
        if (!response.ok) throw new Error('Failed to bulk delete');
        
        setOrders(orders.filter(order => !ids.includes(order.id)));
        showNotification(`${ids.length} orders deleted from database!`, 'warning');
      } catch (error) {
        console.error('Error bulk deleting:', error);
        showNotification('Failed to delete from server', 'error');
      }
    }
  };

  // Duplicate
  const duplicateOrder = (order) => {
    const newOrder = {
      ...order,
      id: Date.now(),
      orderNumber: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      date: new Date().toISOString(),
      customerName: `${order.customerName} (Copy)`,
      lastModified: new Date().toISOString()
    };
    setOrders([newOrder, ...orders]);
    showNotification('Order duplicated locally! (Save to persist)', 'info');
  };

  const importOrders = (importedOrders) => {
    setOrders([...importedOrders, ...orders]);
    showNotification(`${importedOrders.length} orders imported!`, 'success');
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  const getStatistics = () => {
    const filtered = getFilteredAndSortedOrders();
    return {
      total: filtered.length,
      totalRevenue: filtered.reduce((sum, o) => sum + (parseFloat(o.totalAmount) || 0), 0),
      averageValue: filtered.length > 0 
        ? filtered.reduce((sum, o) => sum + (parseFloat(o.totalAmount) || 0), 0) / filtered.length 
        : 0,
      pending: filtered.filter(o => o.status === 'pending').length,
      completed: filtered.filter(o => o.status === 'completed').length
    };
  };

  const generateReport = () => {
    showNotification('Report generated!', 'success');
  };

  const getFilteredAndSortedOrders = () => {
    let filtered = [...orders];
    
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }
    
    filtered.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortBy === 'date') { aVal = new Date(aVal); bVal = new Date(bVal); }
      else if (sortBy === 'amount' || sortBy === 'totalAmount') { aVal = parseFloat(aVal); bVal = parseFloat(bVal); }
      
      if (sortOrder === 'asc') return aVal > bVal ? 1 : -1;
      else return aVal < bVal ? 1 : -1;
    });
    
    return filtered;
  };

  const filteredOrders = getFilteredAndSortedOrders();
  const statistics = getStatistics();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    setIsAuthenticated(false);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  return (
    <Router>
      <div className={`App ${darkMode ? 'dark-theme' : ''}`}>
        {notification && <Notification {...notification} />}
        
        <Routes>
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" /> : <Login onLoginSuccess={handleLoginSuccess} />
          } />
          
          <Route path="/register" element={
            isAuthenticated ? <Navigate to="/" /> : <Register />
          } />

          
          <Route path="/" element={
            !isAuthenticated ? <Navigate to="/login" /> : (
              <div className="dashboard-layout">
                <header className="app-header">
                  <div className="header-content">
                    <div className="logo-section">
                      <div className="logo-placeholder">
                        <img src="/image6.jpeg" alt="Atelier Logo" className="logo-img" />
                      </div>

                      <h1>Atelier Order Management Pro</h1>
                    </div>
                    
                    <div className="header-right">
                      <button 
                        className="dark-mode-toggle"
                        onClick={() => setDarkMode(!darkMode)}
                      >
                        {darkMode ? '☀️' : '🌙'}
                      </button>
                      <button className="btn-logout" onClick={handleLogout}>
                        Logout
                      </button>
                      <div className="date-time">
                        {new Date().toLocaleDateString()} • {new Date().toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </header>
                
                <div className="container">
                  <div className="sidebar">
                    <Dashboard orders={filteredOrders} statistics={statistics} />
                    <Statistics orders={orders} generateReport={generateReport} />
                    <ExportData 
                      onExportCSV={exportToCSV} 
                      orders={filteredOrders}
                    />
                  </div>
                  
                  <div className="main-content">
                    <div className="orders-header">
                      <h2>📋 Orders Management</h2>
                      <button 
                        className="btn-primary"
                        onClick={() => {
                          setEditingOrder(null);
                          setShowForm(!showForm);
                        }}
                      >
                        {showForm ? '✖ Cancel' : '+ New Order'}
                      </button>
                    </div>
                    
                    <SearchFilter 
                      searchTerm={searchTerm}
                      setSearchTerm={setSearchTerm}
                      statusFilter={statusFilter}
                      setStatusFilter={setStatusFilter}
                      sortBy={sortBy}
                      setSortBy={setSortBy}
                      sortOrder={sortOrder}
                      setSortOrder={setSortOrder}
                    />
                    
                    {showForm && (
                      <OrderForm 
                        onSubmit={editingOrder ? updateOrder : addOrder}
                        initialData={editingOrder}
                        onCancel={() => {
                          setShowForm(false);
                          setEditingOrder(null);
                        }}
                      />
                    )}
                    
                    {isLoading ? <div className="loading">Loading orders...</div> : (
                      <OrderList 
                        orders={filteredOrders}
                        onEdit={handleEdit}
                        onDelete={deleteOrder}
                        onDuplicate={duplicateOrder}
                        onViewDetails={(order) => {
                          setSelectedOrder(order);
                          setShowDetails(true);
                        }}
                        onBulkDelete={bulkDeleteOrders}
                      />
                    )}
                    
                    {showDetails && selectedOrder && (
                      <OrderDetails 
                        order={selectedOrder}
                        onClose={() => setShowDetails(false)}
                        onEdit={() => {
                          handleEdit(selectedOrder);
                          setShowDetails(false);
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            )
          } />
        </Routes>
      </div>
    </Router>
  );

  function exportToCSV() {
    const csvHeaders = ['Order Number', 'Customer Name', 'Product', 'Quantity', 'Unit Price', 'Total Amount', 'Status', 'Date'];
    const csvRows = filteredOrders.map(order => [
      order.orderNumber,
      order.customerName,
      order.product,
      order.quantity,
      order.amount,
      order.totalAmount,
      order.status,
      new Date(order.date).toLocaleDateString()
    ]);
    const csvContent = [csvHeaders, ...csvRows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  }
}

export default App;