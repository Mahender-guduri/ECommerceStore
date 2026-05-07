import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/ui/Button/Button';
import styles from './Auth.module.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { user, login, signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(location.state?.from || '/');
    }
  }, [user, navigate, location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      const success = login(formData.email, formData.password);
      if (success) {
        showToast('Logged in successfully!');
        navigate(location.state?.from || '/');
      }
    } else {
      const success = signup(formData.name, formData.email, formData.password);
      if (success) {
        showToast('Account created successfully!');
        navigate(location.state?.from || '/');
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.authContainer}>
        <div className={styles.header}>
          <h1 className={styles.title}>{isLogin ? 'Sign In' : 'Create Account'}</h1>
          <p className={styles.subtitle}>
            {isLogin 
              ? 'Welcome back to LUXURY. Please enter your details.' 
              : 'Join LUXURY to unlock a premium shopping experience.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {!isLogin && (
            <div className={styles.inputGroup}>
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="John Doe" 
              />
            </div>
          )}
          
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              placeholder="hello@example.com" 
            />
          </div>
          
          <div className={styles.inputGroup}>
            <div className={styles.passwordHeader}>
              <label htmlFor="password">Password</label>
              {isLogin && <button type="button" className={styles.forgotLink}>Forgot Password?</button>}
            </div>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              required 
              placeholder="••••••••" 
            />
          </div>

          <Button type="submit" variant="primary" fullWidth className={styles.submitBtn}>
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <div className={styles.footer}>
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={toggleMode} className={styles.toggleBtn}>
              {isLogin ? 'Create Account' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
