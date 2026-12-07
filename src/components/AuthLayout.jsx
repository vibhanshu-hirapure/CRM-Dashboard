import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function AuthLayout({ children, isLogin, setIsLogin }) {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Left Branding Panel */}
        <div className="brand-panel">
          <div>
            <div className="brand-logo">
              <div className="logo-icon">
                <Sparkles size={20} color="#c7d2fe" />
              </div>
              <span>NexusCRM</span>
            </div>

            <div className="brand-content" style={{ marginTop: '3rem' }}>
              {/* <h2>Apne customers ko smart tarike se manage karein.</h2>
              <p>
                Vite + React modular authentication system jo aapke CRM aur SaaS projects ke liye bilkul ready hai.
              </p> */}
            </div>

            <div className="feature-list">
              {/* <div className="feature-item">
                <CheckCircle2 size={16} color="#6ee7b7" />
                <span>Separate reusable components</span>
              </div> */}
              {/* <div className="feature-item">
                <CheckCircle2 size={16} color="#6ee7b7" />
                <span>Real-time form validation</span>
              </div> */}
              {/* <div className="feature-item">
                <ShieldCheck size={16} color="#6ee7b7" />
                <span>Pure CSS — Zero extra setup</span>
              </div> */}
            </div>
          </div>

          <p className="brand-footer">© 2026 NexusCRM Inc.</p>
        </div>

        {/* Right Form Section */}
        <div className="form-panel">
          <div className="form-container">
            <div className="tab-switcher">
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className={`tab-btn ${isLogin ? 'active' : ''}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className={`tab-btn ${!isLogin ? 'active' : ''}`}
              >
                Create Account
              </button>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}