import React from 'react';
import { Category } from '../types/product';

interface Props {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  categoryFilter: Category | '';
  setCategoryFilter: React.Dispatch<React.SetStateAction<Category | ''>>;
  setMinPrice: React.Dispatch<React.SetStateAction<string>>;
  setMaxPrice: React.Dispatch<React.SetStateAction<string>>;
}

const CATEGORIES: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const SearchAndFilter: React.FC<Props> = ({ 
  searchTerm, 
  setSearchTerm, 
  categoryFilter, 
  setCategoryFilter, 
  setMinPrice,
  setMaxPrice,
}) => {
  
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      
      <div>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Tìm kiếm Tên:</label>
        <input 
          type="text" 
          placeholder="Nhập tên sản phẩm..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
      <div>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Lọc Danh mục:</label>
        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value as Category | '')}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">Tất cả</option>
          {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
      <div>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Khoảng giá (Min - Max):</label>
        <input 
          type="number" 
          placeholder="Min" 
          onChange={(e) => setMinPrice(e.target.value)} 
          style={{ width: '80px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <span style={{ margin: '0 5px' }}>-</span>
        <input 
          type="number" 
          placeholder="Max" 
          onChange={(e) => setMaxPrice(e.target.value)} 
          style={{ width: '80px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
    </div>
  );
};

export default SearchAndFilter;