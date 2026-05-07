import React, { useState, useEffect } from 'react';
import { useFilter } from '../../context/FilterContext';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import SortBar from '../../components/SortBar/SortBar';
import ProductCard from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/ui/EmptyState/EmptyState';
import { FiSearch } from 'react-icons/fi';
import styles from './Products.module.css';

const Products = () => {
  const { filteredProducts, searchQuery } = useFilter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate skeleton loading on mount or major filter changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [searchQuery]); // re-trigger loading when search changes as a simple effect

  const skeletons = Array(8).fill(0);

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>All Products</h1>
      </div>

      <div className={styles.layout}>
        <div className={styles.sidebarWrapper}>
          <FilterSidebar 
            isOpen={isSidebarOpen} 
            onClose={() => setIsSidebarOpen(false)} 
          />
        </div>

        <div className={styles.main}>
          <SortBar 
            resultCount={filteredProducts.length} 
            onToggleSidebar={() => setIsSidebarOpen(true)}
          />

          {isLoading ? (
            <div className={styles.grid}>
              {skeletons.map((_, i) => (
                <div key={i} className={styles.skeletonCard}>
                  <div className={styles.skeletonImage}></div>
                  <div className={styles.skeletonText}></div>
                  <div className={styles.skeletonTextShort}></div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className={styles.grid}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState 
              icon={FiSearch}
              title="No products found"
              subtitle="Try adjusting your filters or search query to find what you're looking for."
              ctaLabel="Clear Filters"
              ctaLink="/products" // You might want to bind this to clearFilters function instead, but a link works if we just reload or we can rely on FilterSidebar's clear button
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
