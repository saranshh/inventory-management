import React, { useState } from 'react';
import { Plus, Trash2, X, Info } from 'lucide-react';

export default function Customers({ customers, onCreate, onDelete, error, success }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    onCreate({ name, email, phone }).then((ok) => {
      setIsSubmitting(false);
      if (ok) {
        setName('');
        setEmail('');
        setPhone('');
        setIsOpen(false);
      }
    }).catch(() => setIsSubmitting(false));
  };

  return (
    <div>
      <div className="section-header">
        <div className="section-title">
          <h2>Customer Directory</h2>
          <p>Manage business clients, contact details, and customer profiles.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsOpen(true)}>
          <Plus size={16} /> Add Customer
        </button>
      </div>

      {error && <div className="alert alert-error"><Info size={18} /> {error}</div>}
      {success && <div className="alert alert-success"><Info size={18} /> {success}</div>}

      <div className="glass-card">
        {customers.length === 0 ? (
          <div className="empty-state">
            <Plus size={48} style={{ cursor: 'pointer' }} onClick={() => setIsOpen(true)} />
            <p>No customers recorded yet. Add a customer to make orders.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email Address</th>
                  <th>Phone Number</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((cust) => (
                  <tr key={cust.id}>
                    <td><strong>{cust.name}</strong></td>
                    <td><code>{cust.email}</code></td>
                    <td>{cust.phone}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="btn btn-danger btn-icon-only"
                        onClick={() => setDeleteTarget(cust)}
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

      {isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Create Customer Profile</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setIsOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    required 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    placeholder="jane.doe@example.com"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="tel" 
                    className="form-input" 
                    required 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(false)} disabled={isSubmitting}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Processing...' : 'Save Profile'}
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
              <h3>Delete Customer Profile</h3>
              <button className="btn btn-secondary btn-icon-only" onClick={() => setDeleteTarget(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete customer <strong>{deleteTarget.name}</strong>?</p>
              <p style={{ color: 'var(--color-danger)', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: '500' }}>
                Warning: This will permanently remove all orders associated with this customer.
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
                Delete Customer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
