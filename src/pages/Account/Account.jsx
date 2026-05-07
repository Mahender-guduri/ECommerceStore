import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Account.module.css';

const Account = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Settings & Profile</h1>
        <p className={styles.subtitle}>Manage your account preferences</p>
      </div>

      <div className={styles.content}>
        <div className={styles.section}>
          <h2>Profile Details</h2>
          <div className={styles.details}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Member Since:</strong> 2026</p>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Preferences</h2>
          <div className={styles.settingItem}>
            <div>
              <h3>Email Notifications</h3>
              <p>Receive updates on orders and exclusive offers.</p>
            </div>
            <label className={styles.toggle}>
              <input type="checkbox" defaultChecked />
              <span className={styles.slider}></span>
            </label>
          </div>
          <div className={styles.settingItem}>
            <div>
              <h3>Dark Mode</h3>
              <p>Experience LUXURY in dark luxury mode.</p>
            </div>
            <label className={styles.toggle}>
              <input type="checkbox" defaultChecked disabled />
              <span className={styles.slider}></span>
            </label>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Order History</h2>
          <div className={styles.emptyState}>
            <p>You haven't placed any orders yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
