import React from 'react';

export default function SocialAuthButtons({ onSocialLogin }) {
  return (
    <div className="social-section">
      <div className="divider">
        <span>Or continue with</span>
      </div>

      <div className="social-grid">
        <button type="button" onClick={() => onSocialLogin('Google')} className="social-btn">
          Google
        </button>
        <button type="button" onClick={() => onSocialLogin('GitHub')} className="social-btn">
          GitHub
        </button>
      </div>
    </div>
  );
}