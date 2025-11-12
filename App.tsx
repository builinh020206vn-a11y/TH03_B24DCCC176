// src/App.tsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';
import Layout from './components/Layout'; // Sửa đường dẫn

const App = () => (
  <ProductProvider>
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/add" element={<AddProductPage />} />
          <Route path="/edit/:id" element={<EditProductPage />} />
          <Route path="*" element={<h2 style={{ textAlign: 'center', padding: '50px' }}>404 - Trang không tồn tại</h2>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </ProductProvider>
);

export default App;