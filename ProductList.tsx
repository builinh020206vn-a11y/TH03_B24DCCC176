import React from 'react';
import { Product } from '../types/product';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
}

const ProductList: React.FC<Props> = ({ products }) => {
  if (products.length === 0) {
    return <p style={{ textAlign: 'center', fontSize: '1.2em', color: 'gray', padding: '40px' }}>Không tìm thấy sản phẩm nào phù hợp với tiêu chí tìm kiếm/lọc.</p>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;