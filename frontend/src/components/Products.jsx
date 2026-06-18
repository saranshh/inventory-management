import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, Info } from 'lucide-react';

export default function Products({ products, onCreate, onUpdate, onDelete, error, success }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Form States
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    onCreate({
      name,
      sku,
      price: parseFloat(price),
      quantity: parseInt(quantity, 10)
    }).then((ok) => {
      setIsSubmitting(false);
      if (ok) {
        setName('');
        setSku('');
        setPrice('');
        setQuantity('');
        setIsCreateOpen(false);
      }
    }).catch(() => setIsSubmitting(false));
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    setIsUpdating(true);
    onUpdate(editingProduct.id, {
      name: editingProduct.name,
      sku: editingProduct.sku,
      price: parseFloat(editingProduct.price),
      quantity: parseInt(editingProduct.quantity, 10)
    }).then((ok) => {
      setIsUpdating(false);
      if (ok) {
        setEditingProduct(null);
      }
    }).catch(() => setIsUpdating(false));
  };

  return (
    <div>
      <div className="section-header">
        <div className="section-title">
          <h2>Product Inventory</h2>
          <p>Create, view, update, and manage your inventory products.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsCreateOpen(true)}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {error && <div className="alert alert-error"><Info size={18} /> {error}</div>}
      {success && <div className="alert alert-success"><Info size={18} /> {success}</div>}

      <div className="glass-card">
        {products.length === 0 ? (
          <div className="empty-state">
            <Plus size={48} style={{ cursor: 'pointer' }} onClick={() => setIsCreateOpen(true)} />
            <p>No products available. Add one to get started.</p>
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
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong></td>
                    <td><code>{product.sku}</code></td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>
                      <span className={`badge ${product.quantity < 5 ? 'badge-danger' : 'badge-success'}`}>
                        {product.quantity} units
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="btn btn-secondary btn-icon-only" 
                        style={{ marginRight: '0.5rem' }}
                        onClick={() => setEditingProduct({ ...product })}
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        className="btn btn-danger btn-icon-only"
                        onClick={() => setDeleteTarget(product)}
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

      {/* Create Modal */}
      {isCreateOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Add New Product</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setIsCreateOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCreateSubmit}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Product Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    placeholder="e.g. Ergonomic Office Chair"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">SKU / Unique Code</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={sku} 
                    onChange={e => setSku(e.target.value)} 
                    placeholder="e.g. CHAIR-ERG-01"
                  />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Price ($)</label>
                    <input 
                      type="number" 
                      step="0.01" 
                      min="0.01"
                      className="form-input" 
                      required 
                      value={price} 
                      onChange={e => setPrice(e.target.value)} 
                      placeholder="199.99"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock Quantity</label>
                    <input 
                      type="number" 
                      min="0"
                      className="form-input" 
                      required 
                      value={quantity} 
                      onChange={e => setQuantity(e.target.value)} 
                      placeholder="50"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsCreateOpen(false)} disabled={isSubmitting}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Processing...' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingProduct && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Product</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setEditingProduct(null)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleUpdateSubmit}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Product Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={editingProduct.name} 
                    onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">SKU / Unique Code</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={editingProduct.sku} 
                    onChange={e => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Price ($)</label>
                    <input 
                      type="number" 
                      step="0.01" 
                      min="0.01"
                      className="form-input" 
                      required 
                      value={editingProduct.price} 
                      onChange={e => setEditingProduct({ ...editingProduct, price: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock Quantity</label>
                    <input 
                      type="number" 
                      min="0"
                      className="form-input" 
                      required 
                      value={editingProduct.quantity} 
                      onChange={e => setEditingProduct({ ...editingProduct, quantity: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingProduct(null)} disabled={isUpdating}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                  {isUpdating ? 'Processing...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '420px' }}>
            <div className="modal-header">
              <h3>Delete Product</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setDeleteTarget(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete the product <strong>{deleteTarget.name}</strong>?</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                This operation is permanent and cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button 
                className="btn btn-danger" 
                onClick={() => {
                  onDelete(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
