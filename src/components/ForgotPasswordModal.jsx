import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleReset = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button onClick={onClose} className="modal-close">
          <X size={20} />
        </button>

        {!sent ? (
          <form onSubmit={handleReset}>
            <div className="form-header">
              <h1 style={{ fontSize: '1.2rem' }}>Reset Password</h1>
              <p>Apna email dalein, hum reset link bhej denge.</p>
            </div>
            <div className="form-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="form-input"
                style={{ paddingLeft: '1rem' }}
                required
              />
            </div>
            <button type="submit" className="submit-btn">
              Send Reset Link
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div className="success-badge">
              <CheckCircle2 size={28} />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Link Sent!</h3>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '1.25rem' }}>
              Humne <b>{email}</b> par password reset link bhej diya hai.
            </p>
            <button
              onClick={() => { setSent(false); onClose(); }}
              className="social-btn"
              style={{ width: '100%' }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}