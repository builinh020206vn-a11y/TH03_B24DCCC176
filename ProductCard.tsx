import React from 'react';
import { Product } from '../types/product';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}" không?`)) {
      dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
      alert('Đã xóa sản phẩm thành công!');
    }
  };

  const cardStyle = {
    border: '1px solid #ddd', 
    padding: '15px', 
    borderRadius: '8px', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'space-between'
  };

  const buttonStyle = (color: string) => ({
    padding: '8px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    color: 'white',
    backgroundColor: color,
    marginRight: '8px'
  });

  return (
    <div style={cardStyle}>
      <div>
        <h4 style={{ margin: '0 0 10px 0', color: '#007bff' }}>{product.ten}</h4>
        <p><strong>Danh mục:</strong> {product.danhMuc}</p>
        <p><strong>Giá:</strong> **{product.gia.toLocaleString()} VNĐ**</p>
        <p><strong>Số lượng:</strong> {product.soLuong}</p>
      </div>
      
      <div style={{ marginTop: '15px' }}>
        <button onClick={() => navigate(`/products/${product.id}`)} style={buttonStyle('#2196F3')}>
          Chi Tiết
        </button>
        <button onClick={() => navigate(`/edit/${product.id}`)} style={buttonStyle('#FFC107')}>
          Chỉnh Sửa
        </button>
        <button onClick={handleDelete} style={buttonStyle('#F44336')}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;