import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm'; 
import { useProducts } from '../context/ProductContext';

const EditProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useProducts();

  const productId = Number(id);
  const productToEdit = products.find(p => p.id === productId);

  if (!productToEdit) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Không tìm thấy sản phẩm cần chỉnh sửa!</h2>
        <button onClick={() => navigate('/')} style={{ padding: '10px 20px', cursor: 'pointer' }}>Quay lại trang chủ</button>
      </div>
    );
  }

  return (
    <div>
      <ProductForm initialProduct={productToEdit} />
    </div>
  );
};

export default EditProductPage;