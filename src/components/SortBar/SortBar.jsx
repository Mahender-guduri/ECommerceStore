import React from 'react';
import { useFilter } from '../../context/FilterContext';
import { FiSliders } from 'react-icons/fi';
import styles from './SortBar.module.css';

const SortBar = ({ resultCount, onToggleSidebar }) => {
  const { sortBy, setSortBy } = useFilter();

  return (
    <div className={styles.sortBar}>
      <div className={styles.left}>
        <button className={styles.mobileFilterBtn} onClick={onToggleSidebar}>
          <FiSliders />
          Filters
        </button>
        <span className={styles.resultCount}>
          {resultCount} {resultCount === 1 ? 'Result' : 'Results'}
        </span>
      </div>
      
      <div className={styles.right}>
        <label htmlFor="sort" className={styles.sortLabel}>Sort By:</label>
        <select 
          id="sort" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className={styles.sortSelect}
        >
          <option value="">Featured</option>
          <option value="newest">Newest Arrivals</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default SortBar;
