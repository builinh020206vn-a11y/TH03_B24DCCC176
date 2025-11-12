import React, { useState } from 'react';

import { Product, Category, ProductFormState, ProductError } from '../types/product'; 
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

interface ProductFormProps {
  initialProduct?: Product; 
}
type ConvertedProductData = Omit<Product, 'id'> & { id?: number };

const CATEGORIES: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const validateForm = (data: ConvertedProductData): ProductError => {
  const tempErrors: ProductError = {};

  if (!data.ten || data.ten.trim().length < 3) {
    tempErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự.';
  }
  if (isNaN(data.gia) || data.gia <= 0) {
    tempErrors.gia = 'Giá phải là một số dương hợp lệ.';
  }

  if (isNaN(data.soLuong) || data.soLuong < 1 || !Number.isInteger(data.soLuong)) {
    tempErrors.soLuong = 'Số lượng phải là số nguyên dương.';
  }

  if (!data.danhMuc) {
    tempErrors.danhMuc = 'Vui lòng chọn danh mục.';
  }
  
  return tempErrors;
};

const ProductForm: React.FC<ProductFormProps> = ({ initialProduct }) => {
  const navigate = useNavigate();
  const { dispatch } = useProducts();

  const [formData, setFormData] = useState<ProductFormState>({
    ten: initialProduct?.ten || '',
    danhMuc: initialProduct?.danhMuc || '',
    gia: initialProduct?.gia.toString() || '',
    soLuong: initialProduct?.soLuong.toString() || '',
    moTa: initialProduct?.moTa || '',
    id: initialProduct?.id,
  });

  const [errors, setErrors] = useState<ProductError>({});
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name as keyof ProductError]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData: ConvertedProductData = {
        ...formData,
        gia: Number(formData.gia),
        soLuong: Number(formData.soLuong),
    } as ConvertedProductData;
    const validationErrors = validateForm(productData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (initialProduct) {
        dispatch({ type: 'UPDATE_PRODUCT', payload: productData as Product });
        alert('Cập nhật sản phẩm thành công!');
      } else {
        dispatch({ type: 'ADD_PRODUCT', payload: productData as Product });
        alert('Thêm sản phẩm thành công!');
      }
      navigate('/'); 
    }
  };
  
  const formTitle = initialProduct ? `Chỉnh Sửa Sản Phẩm: ${initialProduct.ten}` : 'Thêm Sản Phẩm Mới';

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>{formTitle}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Tên sản phẩm:</label>
          <input type="text" name="ten" value={formData.ten} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
          {errors.ten && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.ten}</p>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Danh mục:</label>
          <select name="danhMuc" value={formData.danhMuc} onChange={handleChange} style={{ width: '100%', padding: '8px' }}>
            <option value="">-- Chọn danh mục --</option>
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          {errors.danhMuc && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.danhMuc}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Giá (VNĐ):</label>
          <input type="number" name="gia" value={formData.gia} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
          {errors.gia && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.gia}</p>}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Số lượng:</label>
          <input type="number" name="soLuong" value={formData.soLuong} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
          {errors.soLuong && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.soLuong}</p>}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Mô tả:</label>
          <textarea name="moTa" value={formData.moTa} onChange={handleChange} style={{ width: '100%', padding: '8px', minHeight: '80px' }} />
        </div>
        
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {initialProduct ? 'Cập Nhật' : 'Thêm Sản Phẩm'}
        </button>
        <button type="button" onClick={() => navigate('/')} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}>
          Hủy
        </button>
      </form>
    </div>
  );
};

export default ProductForm;