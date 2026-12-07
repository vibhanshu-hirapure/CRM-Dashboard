import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../api';

export default function LoginForm({ onSuccess, onOpenForgotModal }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 6) {
      setError('Sahi email aur kam se kam 6 characters ka password dalein.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await api.login({ email, password });
      localStorage.setItem('nexus_token', res.token);
      localStorage.setItem('nexus_user', JSON.stringify(res.user));
      onSuccess(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-header">
        <h1>Welcome</h1>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="form-group">
        <label className="form-label">Email Address</label>
        <div className="input-wrapper">
          <Mail size={16} className="input-icon" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="form-input"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <div className="label-row">
          <label className="form-label">Password</label>
          <button type="button" onClick={onOpenForgotModal} className="forgot-link">
            Forgot password?
          </button>
        </div>
        <div className="input-wrapper">
          <Lock size={16} className="input-icon" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="form-input"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="eye-btn"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? <Loader2 size={18} className="spin" /> : <>Sign In <ArrowRight size={16} /></>}
      </button>
    </form>
  );
}