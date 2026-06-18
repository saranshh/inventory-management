import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, Users, ShoppingCart, Sun, Moon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Customers from './components/Customers';
import Orders from './components/Orders';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  // App States
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    total_products: 0,
    total_customers: 0,
    total_orders: 0,
    low_stock_products: []
  });

  // Message States
  const [productError, setProductError] = useState('');
  const [productSuccess, setProductSuccess] = useState('');
  const [customerError, setCustomerError] = useState('');
  const [customerSuccess, setCustomerSuccess] = useState('');
  const [orderError, setOrderError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState('');

  // Fetch all data helper
  const fetchData = async () => {
    try {
      const [prodRes, custRes, ordRes, statsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/products`),
        fetch(`${API_BASE_URL}/customers`),
        fetch(`${API_BASE_URL}/orders`),
        fetch(`${API_BASE_URL}/dashboard/stats`)
      ]);

      if (prodRes.ok) setProducts(await prodRes.json());
      if (custRes.ok) setCustomers(await custRes.json());
      if (ordRes.ok) setOrders(await ordRes.json());
      if (statsRes.ok) setStats(await statsRes.json());
    } catch (err) {
      console.error("Error loading application data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Auto-dismiss alert notifications after 4 seconds
  useEffect(() => {
    if (productError || productSuccess) {
      const timer = setTimeout(() => {
        setProductError('');
        setProductSuccess('');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [productError, productSuccess]);

  useEffect(() => {
    if (customerError || customerSuccess) {
      const timer = setTimeout(() => {
        setCustomerError('');
        setCustomerSuccess('');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [customerError, customerSuccess]);

  useEffect(() => {
    if (orderError || orderSuccess) {
      const timer = setTimeout(() => {
        setOrderError('');
        setOrderSuccess('');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [orderError, orderSuccess]);


  // Product Actions
  const handleCreateProduct = async (productData) => {
    setProductError('');
    setProductSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      const data = await res.json();
      if (!res.ok) {
        setProductError(data.detail || 'Failed to create product.');
        return false;
      }
      setProductSuccess('Product successfully created!');
      fetchData();
      return true;
    } catch (err) {
      setProductError('Network connection error.');
      return false;
    }
  };

  const handleUpdateProduct = async (id, updatedData) => {
    setProductError('');
    setProductSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      const data = await res.json();
      if (!res.ok) {
        setProductError(data.detail || 'Failed to update product.');
        return false;
      }
      setProductSuccess('Product details updated!');
      fetchData();
      return true;
    } catch (err) {
      setProductError('Network connection error.');
      return false;
    }
  };

  const handleDeleteProduct = async (id) => {
    setProductError('');
    setProductSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (!res.ok) {
        setProductError(data.detail || 'Failed to delete product.');
        return;
      }
      setProductSuccess('Product successfully deleted.');
      fetchData();
    } catch (err) {
      setProductError('Network connection error.');
    }
  };

  // Customer Actions
  const handleCreateCustomer = async (custData) => {
    setCustomerError('');
    setCustomerSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(custData)
      });
      const data = await res.json();
      if (!res.ok) {
        setCustomerError(data.detail || 'Failed to create customer.');
        return false;
      }
      setCustomerSuccess('Customer account registered!');
      fetchData();
      return true;
    } catch (err) {
      setCustomerError('Network connection error.');
      return false;
    }
  };

  const handleDeleteCustomer = async (id) => {
    setCustomerError('');
    setCustomerSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/customers/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (!res.ok) {
        setCustomerError(data.detail || 'Failed to delete customer.');
        return;
      }
      setCustomerSuccess('Customer removed successfully.');
      fetchData();
    } catch (err) {
      setCustomerError('Network connection error.');
    }
  };

  // Order Actions
  const handleCreateOrder = async (orderData) => {
    setOrderError('');
    setOrderSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.detail || 'Failed to checkout order.');
        return false;
      }
      setOrderSuccess('Purchase order created successfully!');
      fetchData();
      return true;
    } catch (err) {
      setOrderError('Network connection error.');
      return false;
    }
  };

  const handleDeleteOrder = async (id) => {
    setOrderError('');
    setOrderSuccess('');
    try {
      const res = await fetch(`${API_BASE_URL}/orders/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.detail || 'Failed to cancel order.');
        return;
      }
      setOrderSuccess('Order cancelled, items returned to stock.');
      fetchData();
    } catch (err) {
      setOrderError('Network connection error.');
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">I</div>
          <span className="logo-title">InventoryX</span>
        </div>

        <ul className="nav-links">
          <li>
            <button 
              className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} /> Dashboard
            </button>
          </li>
          <li>
            <button 
              className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              <Package size={18} /> Products
            </button>
          </li>
          <li>
            <button 
              className={`nav-btn ${activeTab === 'customers' ? 'active' : ''}`}
              onClick={() => setActiveTab('customers')}
            >
              <Users size={18} /> Customers
            </button>
          </li>
          <li>
            <button 
              className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <ShoppingCart size={18} /> Orders
            </button>
          </li>
        </ul>
      </aside>

      {/* Main content view */}
      <main className="main-viewport">
        {activeTab === 'dashboard' && (
          <Dashboard 
            stats={stats} 
            onRefresh={fetchData} 
            navigateToProducts={() => setActiveTab('products')} 
          />
        )}
        {activeTab === 'products' && (
          <Products 
            products={products} 
            onCreate={handleCreateProduct} 
            onUpdate={handleUpdateProduct} 
            onDelete={handleDeleteProduct}
            error={productError}
            success={productSuccess}
          />
        )}
        {activeTab === 'customers' && (
          <Customers 
            customers={customers} 
            onCreate={handleCreateCustomer} 
            onDelete={handleDeleteCustomer}
            error={customerError}
            success={customerSuccess}
          />
        )}
        {activeTab === 'orders' && (
          <Orders 
            orders={orders} 
            customers={customers} 
            products={products} 
            onCreate={handleCreateOrder} 
            onDelete={handleDeleteOrder}
            error={orderError}
            success={orderSuccess}
          />
        )}
      </main>
    </div>
  );
}
