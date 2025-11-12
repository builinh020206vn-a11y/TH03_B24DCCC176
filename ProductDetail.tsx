import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useProducts();

  const productId = Number(id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Không tìm thấy sản phẩm!</h2>
        <button onClick={() => navigate('/')} style={{ padding: '10px 20px', cursor: 'pointer' }}>Quay lại trang chủ</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '20px auto', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>Chi Tiết Sản Phẩm: {product.ten}</h1>
      <hr />
      <p><strong>ID:</strong> {product.id}</p>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> **{product.gia.toLocaleString()} VNĐ**</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
      
      <button onClick={() => navigate(`/edit/${product.id}`)} style={{ marginRight: '10px', padding: '10px', backgroundColor: '#FFC107', color: 'black', border: 'none', borderRadius: '4px' }}>Chỉnh Sửa</button>
      <button onClick={() => navigate('/')} style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>Quay lại danh sách</button>
    </div>
  );
};

export default ProductDetail;