import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import Button from '../../components/ui/Button/Button';
import styles from './Home.module.css';

const Home = () => {
  // Feature top 4 products
  const featuredProducts = products.slice(0, 4);

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <img 
          src="/images/hero_banner_1778174547271.png" 
          alt="Fashion Editorial" 
          className={styles.heroImage} 
        />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>The New Standard <br/>of Luxury.</h1>
          <p className={styles.heroSubtitle}>
            Discover curated collections crafted for the modern aesthete.
          </p>
          <div className={styles.heroActions}>
            <Link to="/products">
              <Button variant="primary">Shop Collection</Button>
            </Link>
            <Link to="/products?category=Clothing">
              <Button variant="outline" className={styles.whiteOutlineBtn}>View Editorial</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`container ${styles.featuredSection}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Arrivals</h2>
          <Link to="/products" className={styles.viewAll}>View All</Link>
        </div>
        
        <div className={styles.grid}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Banner */}
      <section className={styles.editorialBanner}>
        <div className={`container ${styles.editorialContainer}`}>
          <div className={styles.editorialText}>
            <h2 className={styles.editorialTitle}>Crafted with Intention</h2>
            <p className={styles.editorialDesc}>
              Every piece in the LUXURY collection is selected for its timeless design, exceptional materials, and unparalleled craftsmanship.
            </p>
            <Link to="/products">
              <Button variant="primary">Explore Now</Button>
            </Link>
          </div>
          <div className={styles.editorialImageWrapper}>
            <img 
              src="https://picsum.photos/id/1025/800/800" 
              alt="Craftsmanship" 
              className={styles.editorialImage} 
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
