import React, { useState } from 'react';
import './App.css';
import AuthLayout from './components/AuthLayout';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import SocialAuthButtons from './components/SocialAuthButtons';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('nexus_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  const handleSocialLogin = (provider) => {
    const socialUser = { name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` };
    localStorage.setItem('nexus_user', JSON.stringify(socialUser));
    setUser(socialUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('nexus_token');
    localStorage.removeItem('nexus_user');
    setUser(null);
  };

  // Login ya Sign Up hote hi CRM Dashboard khul jayega
  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <>
      <AuthLayout isLogin={isLogin} setIsLogin={setIsLogin}>
        {isLogin ? (
          <LoginForm
            onSuccess={(userData) => setUser(userData)}
            onOpenForgotModal={() => setIsForgotOpen(true)}
          />
        ) : (
          <SignupForm onSuccess={(userData) => setUser(userData)} />
        )}

        <SocialAuthButtons onSocialLogin={handleSocialLogin} />
      </AuthLayout>

      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
      />
    </>
  );
}