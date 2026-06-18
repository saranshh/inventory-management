import React, { useState } from 'react';
import { Plus, Trash2, X, Eye, Info, Trash } from 'lucide-react';

export default function Orders({ orders, customers, products, onCreate, onDelete, error, success }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [localError, setLocalError] = useState('');
  
  // Create Order States
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }]);

  const handleAddItemRow = () => {
    setItems([...items, { product_id: '', quantity: 1 }]);
  };

  const handleRemoveItemRow = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems.length ? newItems : [{ product_id: '', quantity: 1 }]);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate inputs
    const validatedItems = items.map(item => ({
      product_id: parseInt(item.product_id, 10),
      quantity: parseInt(item.quantity, 10)
    })).filter(item => !isNaN(item.product_id) && item.quantity > 0);

    if (!customerId) {
      setLocalError("Please select a customer.");
      setTimeout(() => setLocalError(''), 4000);
      return;
    }
    if (validatedItems.length === 0) {
      setLocalError("Please add at least one product item.");
      setTimeout(() => setLocalError(''), 4000);
      return;
    }

    setIsSubmitting(true);
    onCreate({
      customer_id: parseInt(customerId, 10),
      items: validatedItems
    }).then((ok) => {
      setIsSubmitting(false);
      if (ok) {
        setCustomerId('');
        setItems([{ product_id: '', quantity: 1 }]);
        setIsOpen(false);
      }
    }).catch(() => setIsSubmitting(false));
  };

  // Helper: calculate total in real-time in creation modal
  const calculateCartTotal = () => {
    return items.reduce((sum, item) => {
      const prod = products.find(p => p.id === parseInt(item.product_id, 10));
      return sum + (prod ? prod.price * (parseInt(item.quantity, 10) || 0) : 0);
    }, 0);
  };

  return (
    <div>
      <div className="section-header">
        <div className="section-title">
          <h2>Purchase Orders</h2>
          <p>Register new orders, view order bills, and manage inventory deductions.</p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => setIsOpen(true)}
          disabled={customers.length === 0 || products.length === 0}
          title={customers.length === 0 || products.length === 0 ? "You need at least one customer and one product to create an order." : ""}
        >
          <Plus size={16} /> Place Order
        </button>
      </div>

      {customers.length === 0 || products.length === 0 ? (
        <div className="alert alert-error" style={{ marginBottom: '1.5rem' }}>
          <Info size={18} />
          <span>
            To place an order, make sure you have created at least one **Product** and one **Customer** profile first.
          </span>
        </div>
      ) : null}

      {localError && <div className="alert alert-error"><Info size={18} /> {localError}</div>}
      {error && <div className="alert alert-error"><Info size={18} /> {error}</div>}
      {success && <div className="alert alert-success"><Info size={18} /> {success}</div>}

      <div className="glass-card">
        {orders.length === 0 ? (
          <div className="empty-state">
            <Plus size={48} />
            <p>No orders recorded yet. Create a new order above.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Name</th>
                  <th>Date & Time</th>
                  <th>Total Amount</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td><code>#ORD-{order.id}</code></td>
                    <td><strong>{order.customer_name}</strong></td>
                    <td>{new Date(order.created_at).toLocaleString()}</td>
                    <td style={{ fontWeight: '600', color: 'var(--color-success)' }}>
                      ${order.total_amount.toFixed(2)}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="btn btn-secondary btn-icon-only" 
                        style={{ marginRight: '0.5rem' }}
                        onClick={() => setSelectedOrder(order)}
                        title="View details"
                      >
                        <Eye size={14} />
                      </button>
                      <button 
                        className="btn btn-danger btn-icon-only"
                        onClick={() => setDeleteTarget(order)}
                        title="Cancel order (restores stock)"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Place Order Modal */}
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h3>Place Purchase Order</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setIsOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">Select Customer</label>
                  <select 
                    className="form-input" 
                    required 
                    value={customerId} 
                    onChange={e => setCustomerId(e.target.value)}
                    style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--bg-card-border)', color: 'var(--text-main)', width: '100%' }}
                  >
                    <option value="">-- Choose Customer --</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="form-label" style={{ fontWeight: '600' }}>Order Items</span>
                  <button type="button" className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.85rem' }} onClick={handleAddItemRow}>
                    + Add Item
                  </button>
                </div>

                {items.map((item, index) => {
                  const selectedProd = products.find(p => p.id === parseInt(item.product_id, 10));
                  return (
                    <div className="order-item-builder" key={index}>
                      <div className="order-item-row">
                        <div className="form-group">
                          <label className="form-label">Product</label>
                          <select 
                            className="form-input" 
                            required 
                            value={item.product_id}
                            onChange={e => handleItemChange(index, 'product_id', e.target.value)}
                            style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-main)' }}
                          >
                            <option value="">-- Select Product --</option>
                            {products.map(p => (
                              <option key={p.id} value={p.id}>
                                {p.name} (${p.price.toFixed(2)} - {p.quantity} in stock)
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Qty</label>
                          <input 
                            type="number" 
                            min="1" 
                            className="form-input" 
                            required 
                            value={item.quantity}
                            onChange={e => handleItemChange(index, 'quantity', e.target.value)}
                          />
                        </div>
                        <button 
                          type="button" 
                          className="btn btn-danger btn-icon-only"
                          style={{ height: '38px', width: '38px' }}
                          onClick={() => handleRemoveItemRow(index)}
                        >
                          <Trash size={14} />
                        </button>
                      </div>
                      {selectedProd && (
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                          <span>SKU: {selectedProd.sku}</span>
                          <span>Subtotal: ${(selectedProd.price * (parseInt(item.quantity, 10) || 0)).toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div style={{ borderTop: '1px solid var(--bg-card-border)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '600' }}>Estimated Total:</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-success)' }}>
                    ${calculateCartTotal().toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(false)} disabled={isSubmitting}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Processing...' : 'Submit Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Order details #ORD-{selectedOrder.id}</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setSelectedOrder(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <div style={{ marginBottom: '1.25rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Customer Profile</p>
                <p style={{ fontSize: '1.05rem', fontWeight: '600' }}>{selectedOrder.customer_name}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Placed on: {new Date(selectedOrder.created_at).toLocaleString()}</p>
              </div>
              <div className="table-container" style={{ marginBottom: '1.25rem' }}>
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Qty</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.product_name}</td>
                        <td><code>{item.product_sku}</code></td>
                        <td>{item.quantity}</td>
                        <td>${((item.price_at_order || 0) * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600' }}>Total Paid:</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-success)' }}>
                  ${selectedOrder.total_amount.toFixed(2)}
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Order Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '420px' }}>
            <div className="modal-header">
              <h3>Cancel & Delete Order</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setDeleteTarget(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to cancel and delete order <strong>#ORD-{deleteTarget.id}</strong>?</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                This will restore all quantity allocations back to product inventory stock.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>No, Keep Order</button>
              <button 
                className="btn btn-danger" 
                onClick={() => {
                  onDelete(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                Yes, Cancel Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
