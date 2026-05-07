import React from 'react';
import { useFilter } from '../../context/FilterContext';
import styles from './FilterSidebar.module.css';
import { FiX } from 'react-icons/fi';

const categories = ["Clothing", "Footwear", "Accessories", "Bags"];
const brands = ["Aura", "Velvet", "Noir", "Lumina", "Zenith"];

const FilterSidebar = ({ isOpen, onClose }) => {
  const {
    selectedCategories, setSelectedCategories,
    selectedBrands, setSelectedBrands,
    priceRange, setPriceRange,
    inStockOnly, setInStockOnly,
    searchQuery, setSearchQuery
  } = useFilter();

  const handleCategoryChange = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handlePriceChange = (e) => {
    setPriceRange([0, parseInt(e.target.value)]);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 500]);
    setInStockOnly(false);
    setSearchQuery('');
  };

  return (
    <>
      <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`} onClick={onClose}></div>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h3 className={styles.title}>Filters</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className={styles.content}>
          {searchQuery && (
            <div className={styles.section}>
              <div className={styles.activeSearch}>
                Showing results for: <strong>"{searchQuery}"</strong>
                <button onClick={() => setSearchQuery('')} className={styles.clearSearchBtn}>Clear</button>
              </div>
            </div>
          )}

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Category</h4>
            <div className={styles.checkboxGroup}>
              {categories.map(cat => (
                <label key={cat} className={styles.checkboxLabel}>
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                    className={styles.checkbox}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Brand</h4>
            <div className={styles.checkboxGroup}>
              {brands.map(brand => (
                <label key={brand} className={styles.checkboxLabel}>
                  <input 
                    type="checkbox" 
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className={styles.checkbox}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Price Range: $0 - ${priceRange[1]}</h4>
            <input 
              type="range" 
              min="0" 
              max="500" 
              step="10"
              value={priceRange[1]}
              onChange={handlePriceChange}
              className={styles.slider}
            />
          </div>

          <div className={styles.section}>
            <label className={styles.toggleLabel}>
              <span>In Stock Only</span>
              <input 
                type="checkbox" 
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className={styles.toggle}
              />
            </label>
          </div>

          <button onClick={clearFilters} className={styles.clearBtn}>
            Clear All Filters
          </button>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;
