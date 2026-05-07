import React from 'react';
import styles from './QuantityStepper.module.css';
import { FiMinus, FiPlus } from 'react-icons/fi';

const QuantityStepper = ({ value, onChange, min = 1, max = 10 }) => {
  const handleDecrease = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrease = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={styles.stepper}>
      <button 
        className={styles.btn} 
        onClick={handleDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <FiMinus />
      </button>
      <span className={styles.value}>{value}</span>
      <button 
        className={styles.btn} 
        onClick={handleIncrease}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <FiPlus />
      </button>
    </div>
  );
};

export default QuantityStepper;
