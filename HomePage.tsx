import React, { useState, useMemo, useCallback } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductList from '../components/ProductList'; 
import Pagination from '../components/Pagination'; 
import SearchAndFilter from '../components/SearchAndFilter';
import { Category } from '../types/product';
import { Link } from 'react-router-dom';

const PRODUCTS_PER_PAGE = 6;

const HomePage: React.FC = () => {
  const { products } = useProducts();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | ''>('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchTerm) {
      result = result.filter(p => p.ten.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (categoryFilter) {
      result = result.filter(p => p.danhMuc === categoryFilter);
    }

    const min = Number(minPrice) || 0;
    const max = Number(maxPrice) || Infinity;
    
    result = result.filter(p => p.gia >= min && p.gia <= max);

    setCurrentPage(1);
    return result;
  }, [products, searchTerm, categoryFilter, minPrice, maxPrice]);
  
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const productsToDisplay = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );
  
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0); 
  }, []);

  return (
    <div style={{ padding: '0 0 20px 0' }}>
      <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Danh Sách Sản Phẩm</h2>
      
      <Link to="/add">
        <button style={{ marginBottom: '20px', padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          + Thêm Sản Phẩm Mới
        </button>
      </Link>
      
      <SearchAndFilter 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />
      
      <ProductList products={productsToDisplay} />

      {filteredProducts.length > 0 && (
        <Pagination 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalProducts={filteredProducts.length}
        />
      )}
    </div>
  );
};

export default HomePage;