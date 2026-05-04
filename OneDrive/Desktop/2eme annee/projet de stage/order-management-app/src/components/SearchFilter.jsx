import React from 'react';

function SearchFilter({ 
  searchTerm, 
  setSearchTerm, 
  statusFilter, 
  setStatusFilter,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder 
}) {
  return (
    <div className="search-filter-bar">
      <div className="search-box">
        <input
          type="text"
          placeholder=" Search by customer, product, or order number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="filter-group">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
        </select>
        
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="customerName">Sort by Customer</option>
          <option value="totalAmount">Sort by Amount</option>
          <option value="status">Sort by Status</option>
        </select>
        
        <button 
          className="sort-order-btn"
          onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
        >
          {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
        </button>
      </div>
    </div>
  );
}

export default SearchFilter;