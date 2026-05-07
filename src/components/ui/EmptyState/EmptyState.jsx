import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import styles from './EmptyState.module.css';

const EmptyState = ({ icon: Icon, title, subtitle, ctaLabel, ctaLink }) => {
  return (
    <div className={styles.container}>
      {Icon && (
        <div className={styles.iconWrapper}>
          <Icon className={styles.icon} />
        </div>
      )}
      <h3 className={styles.title}>{title}</h3>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {ctaLabel && ctaLink && (
        <Link to={ctaLink}>
          <Button variant="primary" className={styles.cta}>
            {ctaLabel}
          </Button>
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
