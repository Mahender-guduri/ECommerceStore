import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FiTrash2, FiShoppingCart, FiArrowRight } from 'react-icons/fi';
import QuantityStepper from '../../components/ui/QuantityStepper/QuantityStepper';
import Button from '../../components/ui/Button/Button';
import EmptyState from '../../components/ui/EmptyState/EmptyState';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, updateQty, removeFromCart, subtotal, discount, shipping, grandTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className={`container ${styles.page}`}>
        <EmptyState 
          icon={FiShoppingCart}
          title="Your cart is empty"
          subtitle="Looks like you haven't added anything to your cart yet."
          ctaLabel="Start Shopping"
          ctaLink="/products"
        />
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>Shopping Cart</h1>
      
      <div className={styles.layout}>
        {/* Cart Items List */}
        <div className={styles.main}>
          <div className={styles.cartList}>
            {cartItems.map((item) => (
              <div key={item.cartItemId} className={styles.cartItem}>
                <Link to={`/products/${item.id}`} className={styles.imageContainer}>
                  <img src={item.image} alt={item.name} className={styles.image} />
                </Link>
                
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <div>
                      <div className={styles.brand}>{item.brand}</div>
                      <Link to={`/products/${item.id}`} className={styles.itemName}>
                        {item.name}
                      </Link>
                    </div>
                    <button 
                      className={styles.removeBtn} 
                      onClick={() => removeFromCart(item.cartItemId)}
                      aria-label="Remove item"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                  
                  <div className={styles.metaRow}>
                    {item.size && item.size !== 'One Size' && (
                      <span className={styles.meta}>Size: {item.size}</span>
                    )}
                    {item.color && item.color !== 'Default' && (
                      <span className={styles.meta}>Color: {item.color}</span>
                    )}
                  </div>

                  <div className={styles.actionRow}>
                    <QuantityStepper 
                      value={item.qty} 
                      onChange={(newQty) => updateQty(item.cartItemId, newQty)} 
                      max={10} 
                    />
                    <div className={styles.itemPrice}>
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className={styles.sidebar}>
          <div className={styles.summaryCard}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            {discount > 0 && (
              <div className={`${styles.summaryRow} ${styles.discountRow}`}>
                <span>Discount (10% off &gt; $500)</span>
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
            
            <Button 
              variant="primary" 
              fullWidth 
              className={styles.checkoutBtn}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <FiArrowRight />
            </Button>
            
            <Link to="/products" className={styles.continueLink}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
