import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiHeart, FiShoppingCart, FiMenu, FiX, FiUser, FiSettings } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useFilter } from '../../context/FilterContext';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { setSearchQuery } = useFilter();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput);
      navigate('/products');
      setIsSearchOpen(false);
      setSearchInput('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'Wishlist', path: '/wishlist' }
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        
        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileMenuBtn}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Logo */}
        <Link to="/" className={styles.logo}>
          LUXURY
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navLinks.map(link => (
            <NavLink 
              key={link.name} 
              to={link.path}
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Icons */}
        <div className={styles.iconsContainer}>
          {isSearchOpen ? (
            <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
              <input 
                type="text" 
                placeholder="Search..." 
                className={styles.searchInput}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                autoFocus
              />
              <button type="button" onClick={() => setIsSearchOpen(false)} className={styles.iconBtn}>
                <FiX />
              </button>
            </form>
          ) : (
            <button className={styles.iconBtn} onClick={() => setIsSearchOpen(true)}>
              <FiSearch />
            </button>
          )}

          <Link to={user ? "/account" : "/login"} className={styles.iconBtn} title={user ? "Account" : "Sign In"}>
            <FiUser />
          </Link>

          {user && (
            <div className={styles.settingsWrapper}>
              <button 
                className={styles.iconBtn} 
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                title="Settings"
              >
                <FiSettings />
              </button>
              {isSettingsOpen && (
                <div className={styles.settingsDropdown}>
                  <Link 
                    to="/account" 
                    className={styles.dropdownItem}
                    onClick={() => setIsSettingsOpen(false)}
                  >
                    Settings
                  </Link>
                  <button 
                    className={styles.dropdownItem}
                    onClick={() => {
                      logout();
                      setIsSettingsOpen(false);
                    }}
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          )}

          <Link to="/wishlist" className={styles.iconBtn}>
            <FiHeart />
            {wishlistItems.length > 0 && (
              <span className={styles.badge}>{wishlistItems.length}</span>
            )}
          </Link>

          <Link to="/cart" className={styles.iconBtn}>
            <FiShoppingCart />
            {totalItems > 0 && (
              <span className={`${styles.badge} ${styles.bumpAnimation}`} key={totalItems}>
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className={styles.mobileNav}>
          {navLinks.map(link => (
            <NavLink 
              key={link.name} 
              to={link.path}
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
