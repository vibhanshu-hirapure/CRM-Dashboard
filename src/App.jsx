// import React, { useState } from 'react';
// import './App.css';
// import AuthLayout from './components/AuthLayout';
// import LoginForm from './components/LoginForm';
// import SignupForm from './components/SignupForm';
// import SocialAuthButtons from './components/SocialAuthButtons';
// import ForgotPasswordModal from './components/ForgotPasswordModal';
// import Dashboard from './components/Dashboard';

// export default function App() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [user, setUser] = useState(() => {
//     const savedUser = localStorage.getItem('nexus_user');
//     return savedUser ? JSON.parse(savedUser) : null;
//   });
//   const [isForgotOpen, setIsForgotOpen] = useState(false);

//   const handleSocialLogin = (provider) => {
//     const socialUser = { name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` };
//     localStorage.setItem('nexus_user', JSON.stringify(socialUser));
//     setUser(socialUser);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('nexus_token');
//     localStorage.removeItem('nexus_user');
//     setUser(null);
//   };

//   // Login ya Sign Up hote hi CRM Dashboard khul jayega
//   if (user) {
//     return <Dashboard user={user} onLogout={handleLogout} />;
//   }

//   return (
//     <>
//       <AuthLayout isLogin={isLogin} setIsLogin={setIsLogin}>
//         {isLogin ? (
//           <LoginForm
//             onSuccess={(userData) => setUser(userData)}
//             onOpenForgotModal={() => setIsForgotOpen(true)}
//           />
//         ) : (
//           <SignupForm onSuccess={(userData) => setUser(userData)} />
//         )}

//         <SocialAuthButtons onSocialLogin={handleSocialLogin} />
//       </AuthLayout>

//       <ForgotPasswordModal
//         isOpen={isForgotOpen}
//         onClose={() => setIsForgotOpen(false)}
//       />
//     </>
//   );
// }



import React, { useState, useEffect } from 'react';
import './App.css';
import AuthLayout from './components/AuthLayout';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import SocialAuthButtons from './components/SocialAuthButtons';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import Dashboard from './components/Dashboard';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('nexus_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  // OAuth redirect ke baad URL se token aur user info nikalna
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const name = params.get('name');
    const email = params.get('email');
    const error = params.get('error');

    if (token && email) {
      const oauthUser = { name: name || email.split('@')[0], email };
      localStorage.setItem('nexus_token', token);
      localStorage.setItem('nexus_user', JSON.stringify(oauthUser));
      setUser(oauthUser);
      // URL ko clean karna taaki token address bar mein na rahe
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (error) {
      alert('Login failed: ' + error.replaceAll('_', ' '));
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleSocialLogin = (provider) => {
    // "Google" -> /api/auth/google, "GitHub" -> /api/auth/github
    window.location.href = `${BASE_URL}/auth/${provider.toLowerCase()}`;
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