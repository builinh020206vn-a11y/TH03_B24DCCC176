import React from 'react';
import { Link } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div>
    <header style={{ backgroundColor: '#282c34', padding: '15px', color: 'white', marginBottom: '20px', borderBottom: '3px solid #61dafb' }}>
      <h1 style={{ margin: 0 }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>📦 Quản Lý Sản Phẩm (React TS)</Link>
      </h1>
    </header>
    <main style={{ padding: '0 20px' }}>{children}</main>
  </div>
);

export default Layout;