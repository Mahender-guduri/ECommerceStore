import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>LUXURY</h2>
          <p className={styles.tagline}>Curated premium fashion & lifestyle essentials.</p>
          <div className={styles.socials}>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Pinterest"><FaPinterest /></a>
          </div>
        </div>
        
        <div className={styles.linksWrapper}>
          <div className={styles.linkGroup}>
            <h4 className={styles.title}>Shop</h4>
            <Link to="/products" className={styles.link}>All Products</Link>
            <Link to="/products?category=Clothing" className={styles.link}>Clothing</Link>
            <Link to="/products?category=Bags" className={styles.link}>Bags</Link>
            <Link to="/products?category=Footwear" className={styles.link}>Footwear</Link>
          </div>
          
          <div className={styles.linkGroup}>
            <h4 className={styles.title}>Support</h4>
            <Link to="#" className={styles.link}>Contact Us</Link>
            <Link to="#" className={styles.link}>FAQs</Link>
            <Link to="#" className={styles.link}>Shipping & Returns</Link>
          </div>
          
          <div className={styles.linkGroup}>
            <h4 className={styles.title}>About</h4>
            <Link to="#" className={styles.link}>Our Story</Link>
            <Link to="#" className={styles.link}>Sustainability</Link>
            <Link to="#" className={styles.link}>Careers</Link>
          </div>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} LUXURY. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
