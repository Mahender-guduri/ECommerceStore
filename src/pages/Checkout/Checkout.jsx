import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../../components/ui/Button/Button';
import Modal from '../../components/ui/Modal/Modal';
import { FiCheckCircle } from 'react-icons/fi';
import styles from './Checkout.module.css';

const Checkout = () => {
  const { cartItems, subtotal, discount, shipping, grandTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Prevent accessing checkout with empty cart
  React.useEffect(() => {
    if (cartItems.length === 0 && !isModalOpen) {
      navigate('/cart');
    }
  }, [cartItems, navigate, isModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0 && !isModalOpen) return null;

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>Checkout</h1>
      
      <div className={styles.layout}>
        {/* Forms */}
        <div className={styles.main}>
          <form id="checkout-form" onSubmit={handleSubmit} className={styles.formContainer}>
            
            {/* Contact Info */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>1. Contact Information</h2>
              <div className={styles.grid2}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" required placeholder="John Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" required placeholder="john@example.com" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" required placeholder="+1 (555) 000-0000" />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>2. Shipping Address</h2>
              <div className={styles.inputGroup}>
                <label htmlFor="address">Street Address</label>
                <input type="text" id="address" required placeholder="123 Luxury Ave, Suite 100" />
              </div>
              <div className={styles.grid2}>
                <div className={styles.inputGroup}>
                  <label htmlFor="city">City</label>
                  <input type="text" id="city" required placeholder="New York" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="state">State / Province</label>
                  <input type="text" id="state" required placeholder="NY" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="pincode">ZIP / Postal Code</label>
                  <input type="text" id="pincode" required placeholder="10001" />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="country">Country</label>
                  <select id="country" required defaultValue="US">
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>3. Payment Method</h2>
              <div className={styles.paymentMethods}>
                <label className={`${styles.paymentOption} ${paymentMethod === 'credit' ? styles.activePayment : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="credit" 
                    checked={paymentMethod === 'credit'}
                    onChange={() => setPaymentMethod('credit')}
                  />
                  <span>Credit Card</span>
                </label>
                <label className={`${styles.paymentOption} ${paymentMethod === 'upi' ? styles.activePayment : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="upi" 
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                  />
                  <span>UPI</span>
                </label>
                <label className={`${styles.paymentOption} ${paymentMethod === 'cod' ? styles.activePayment : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <span>Cash on Delivery</span>
                </label>
              </div>

              {paymentMethod === 'credit' && (
                <div className={styles.creditCardForm}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="cc-num">Card Number</label>
                    <input type="text" id="cc-num" required placeholder="0000 0000 0000 0000" pattern="\d{16}" title="16 digit card number" />
                  </div>
                  <div className={styles.grid2}>
                    <div className={styles.inputGroup}>
                      <label htmlFor="cc-exp">Expiry (MM/YY)</label>
                      <input type="text" id="cc-exp" required placeholder="MM/YY" pattern="\d{2}/\d{2}" />
                    </div>
                    <div className={styles.inputGroup}>
                      <label htmlFor="cc-cvv">CVV</label>
                      <input type="text" id="cc-cvv" required placeholder="123" pattern="\d{3,4}" />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className={styles.upiForm}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="upi-id">UPI ID</label>
                    <input type="text" id="upi-id" required placeholder="username@bank" />
                  </div>
                </div>
              )}
            </section>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className={styles.sidebar}>
          <div className={styles.summaryCard}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            
            <div className={styles.itemList}>
              {cartItems.map(item => (
                <div key={item.cartItemId} className={styles.itemMin}>
                  <div className={styles.itemMinImg}>
                    <img src={item.image} alt={item.name} />
                    <span className={styles.itemMinQty}>{item.qty}</span>
                  </div>
                  <div className={styles.itemMinInfo}>
                    <div className={styles.itemMinName}>{item.name}</div>
                    <div className={styles.itemMinMeta}>
                      {item.size !== 'One Size' ? `${item.size} ` : ''} 
                      {item.color !== 'Default' ? `| ${item.color}` : ''}
                    </div>
                  </div>
                  <div className={styles.itemMinPrice}>
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.totalsContainer}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className={`${styles.summaryRow} ${styles.discountRow}`}>
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              
              <div className={styles.divider}></div>
              
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              type="submit" 
              form="checkout-form" 
              variant="primary" 
              fullWidth 
              className={styles.placeOrderBtn}
            >
              Place Order
            </Button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Order Confirmed">
        <div className={styles.successModal}>
          <FiCheckCircle className={styles.successIcon} />
          <h3 className={styles.successTitle}>Thank you for your order!</h3>
          <p className={styles.successMessage}>
            Your order has been placed successfully. We'll send you an email confirmation with tracking details shortly.
          </p>
          <Button variant="primary" onClick={handleCloseModal} fullWidth>
            Return to Home
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Checkout;
