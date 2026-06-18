import React from 'react';
import { Package, Users, ShoppingCart, AlertTriangle, RefreshCw } from 'lucide-react';

export default function Dashboard({ stats, onRefresh, navigateToProducts }) {
  return (
    <div>
      <div className="section-header">
        <div className="section-title">
          <h2>Overview Dashboard</h2>
          <p>Real-time health check of your inventory, clients, and purchases.</p>
        </div>
        <button className="btn btn-secondary" onClick={onRefresh}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Package size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Products</h3>
            <div className="value">{stats.total_products}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon cyan">
            <Users size={24} />
          </div>
          <div className="stat-details">
            <h3>Customers</h3>
            <div className="value">{stats.total_customers}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ShoppingCart size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Orders</h3>
            <div className="value">{stats.total_orders}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-details">
            <h3>Low Stock Alert</h3>
            <div className="value">{stats.low_stock_products.length}</div>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <div className="glass-card-header">
          <h3>Low Stock Products</h3>
          <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={navigateToProducts}>
            Manage Products
          </button>
        </div>
        {stats.low_stock_products.length === 0 ? (
          <div className="empty-state">
            <Package size={48} />
            <p>All products are sufficiently stocked (&gt;= 5 units).</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>SKU / Code</th>
                  <th>Price</th>
                  <th>Stock Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.low_stock_products.map((product) => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong></td>
                    <td><code>{product.sku}</code></td>
                    <td>${product.price.toFixed(2)}</td>
                    <td style={{ color: 'var(--color-danger)', fontWeight: '600' }}>
                      {product.quantity}
                    </td>
                    <td>
                      <span className="badge badge-danger">
                        {product.quantity === 0 ? 'Out of stock' : 'Low stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
