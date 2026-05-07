import React from 'react';
import { useWishlist } from '../../context/WishlistContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/ui/EmptyState/EmptyState';
import { FiHeart } from 'react-icons/fi';
import styles from './Wishlist.module.css';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className={`container ${styles.page}`}>
        <EmptyState 
          icon={FiHeart}
          title="Your wishlist is empty"
          subtitle="Save items you love here and review them later."
          ctaLabel="Explore Products"
          ctaLink="/products"
        />
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Wishlist</h1>
        <p className={styles.subtitle}>{wishlistItems.length} items saved</p>
      </div>

      <div className={styles.grid}>
        {wishlistItems.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
