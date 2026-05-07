import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from '../ui/StarRating/StarRating';
import Badge from '../ui/Badge/Badge';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  
  const wishlisted = isWishlisted(product.id);
  const [isHovered, setIsHovered] = useState(false);

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!product.inStock) return;
    // For quick add, use the first available size and color
    const size = product.sizes ? product.sizes[0] : 'One Size';
    const color = product.colors ? product.colors[0] : 'Default';
    addToCart(product, 1, size, color);
    showToast(`Added ${product.name} to cart`);
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <Link 
      to={`/products/${product.id}`} 
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageContainer}>
        <img 
          src={product.image} 
          alt={product.name} 
          className={`${styles.image} ${isHovered ? styles.zoomed : ''}`}
          loading="lazy"
        />
        
        {/* Badges */}
        <div className={styles.badges}>
          {!product.inStock && <Badge variant="error">Sold Out</Badge>}
          {product.inStock && discountPercent > 0 && (
            <Badge variant="accent">-{discountPercent}%</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          className={`${styles.wishlistBtn} ${wishlisted ? styles.active : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {wishlisted ? <FaHeart /> : <FiHeart />}
        </button>

        {/* Quick Add Overlay */}
        <div className={`${styles.overlay} ${isHovered && product.inStock ? styles.visible : ''}`}>
          <button 
            className={styles.quickAddBtn}
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <FiShoppingCart className={styles.cartIcon} />
            Quick Add
          </button>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.brand}>{product.brand}</div>
        <h3 className={styles.name}>{product.name}</h3>
        
        <div className={styles.ratingWrapper}>
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>${product.price}</span>
          {product.originalPrice && (
            <span className={styles.originalPrice}>${product.originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
