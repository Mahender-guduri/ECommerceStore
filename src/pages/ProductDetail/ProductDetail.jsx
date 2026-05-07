import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../../components/ui/StarRating/StarRating';
import QuantityStepper from '../../components/ui/QuantityStepper/QuantityStepper';
import Button from '../../components/ui/Button/Button';
import Badge from '../../components/ui/Badge/Badge';
import ProductCard from '../../components/ProductCard/ProductCard';
import { FiHeart, FiShoppingCart, FiChevronRight } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import styles from './ProductDetail.module.css';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || 'One Size');
      setSelectedColor(product.colors?.[0] || 'Default');
      setQuantity(1);
      setActiveImage(0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className={`container ${styles.notFound}`}>
        <h2>Product not found</h2>
        <Link to="/products"><Button variant="primary">Back to Shop</Button></Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  
  // Generate mock gallery images
  const galleryImages = [
    product.image,
    `${product.image}?random=1`,
    `${product.image}?random=2`,
    `${product.image}?random=3`
  ];

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    showToast(`Added ${quantity} ${product.name} to cart`);
  };

  const colorMap = {
    'Black': '#000000', 'Navy': '#000080', 'Cream': '#FFFDD0', 'Charcoal': '#36454F',
    'Camel': '#C19A6B', 'Emerald': '#50C878', 'Burgundy': '#800020', 'Tan': '#D2B48C',
    'Olive': '#808000', 'Oxblood': '#4A0000', 'Tortoiseshell': '#5C3A21', 'Ivory': '#FFFFF0',
    'Dusty Rose': '#DCAE96', 'Cognac': '#9A463D', 'Gold': '#FFD700', 'Silver': '#C0C0C0',
    'Stone': '#877F7D', 'White': '#FFFFFF', 'Champagne': '#F7E7CE', 'Brown': '#A52A2A'
  };

  return (
    <div className={`container ${styles.page}`}>
      {/* Breadcrumbs */}
      <nav className={styles.breadcrumbs}>
        <Link to="/">Home</Link>
        <FiChevronRight />
        <Link to="/products">Shop</Link>
        <FiChevronRight />
        <Link to={`/products?category=${product.category}`}>{product.category}</Link>
        <FiChevronRight />
        <span>{product.name}</span>
      </nav>

      <div className={styles.productSection}>
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.thumbnails}>
            {galleryImages.map((img, idx) => (
              <button 
                key={idx} 
                className={`${styles.thumbnailBtn} ${activeImage === idx ? styles.activeThumb : ''}`}
                onClick={() => setActiveImage(idx)}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>
          <div className={styles.mainImageContainer}>
            <img src={galleryImages[activeImage]} alt={product.name} className={styles.mainImage} />
            {!product.inStock && <Badge variant="error" className={styles.statusBadge}>Sold Out</Badge>}
          </div>
        </div>

        {/* Details */}
        <div className={styles.details}>
          <div className={styles.brand}>{product.brand}</div>
          <h1 className={styles.title}>{product.name}</h1>
          
          <div className={styles.ratingRow}>
            <StarRating rating={product.rating} count={product.reviewCount} />
            <span className={styles.ratingText}>{product.rating} / 5.0</span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>${product.originalPrice}</span>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.divider}></div>

          {/* Selectors */}
          {product.colors && product.colors.length > 0 && (
            <div className={styles.selectorSection}>
              <div className={styles.selectorHeader}>
                <span className={styles.selectorLabel}>Color</span>
                <span className={styles.selectedValue}>{selectedColor}</span>
              </div>
              <div className={styles.colorSwatches}>
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`${styles.swatch} ${selectedColor === color ? styles.activeSwatch : ''}`}
                    style={{ backgroundColor: colorMap[color] || color }}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select ${color}`}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size' && product.sizes[0] !== 'Standard' && (
            <div className={styles.selectorSection}>
              <div className={styles.selectorHeader}>
                <span className={styles.selectorLabel}>Size</span>
                <span className={styles.selectedValue}>{selectedSize}</span>
              </div>
              <div className={styles.sizeGrid}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.activeSize : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className={styles.actionSection}>
            <div className={styles.quantityWrapper}>
              <span className={styles.selectorLabel}>Quantity</span>
              <QuantityStepper value={quantity} onChange={setQuantity} max={5} />
            </div>

            <div className={styles.buttonsRow}>
              <Button 
                variant="primary" 
                fullWidth 
                className={styles.addBtn}
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <FiShoppingCart />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <button 
                className={`${styles.wishlistBtn} ${wishlisted ? styles.activeWishlist : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle Wishlist"
              >
                {wishlisted ? <FaHeart /> : <FiHeart />}
              </button>
            </div>
          </div>
          
          <div className={styles.meta}>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Tags:</strong> {product.tags.join(', ')}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>You May Also Like</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
