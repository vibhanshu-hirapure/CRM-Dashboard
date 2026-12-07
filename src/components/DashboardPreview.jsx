import React from 'react';
import { LogOut, CheckCircle2 } from 'lucide-react';

export default function DashboardPreview({ user, onLogout }) {
  return (
    <div className="auth-wrapper">
      <div className="dashboard-card">
        <div className="success-badge">
          <CheckCircle2 size={32} />
        </div>
        <h2>Welcome, {user.name}!</h2>
        <p style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.25rem' }}>
          {user.email}
        </p>
        <div className="info-pill">
          Aap successfully login ho chuke hain. Yahan se aap apne CRM dashboard par redirect kar sakte hain.
        </div>
        <button onClick={onLogout} className="logout-btn">
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
}