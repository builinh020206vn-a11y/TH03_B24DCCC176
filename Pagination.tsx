import React from 'react';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalProducts: number;
}

const Pagination: React.FC<Props> = ({ currentPage, totalPages, onPageChange, totalProducts }) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const buttonStyle = {
    padding: '8px 12px',
    margin: '0 5px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: 'white',
  };

  return (
    <div style={{ textAlign: 'center', margin: '30px 0' }}>
      
      <p style={{ marginBottom: '10px', fontSize: '0.9em', color: '#555' }}>
        Hiển thị tổng cộng **{totalProducts}** sản phẩm.
      </p>

      <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1}
        style={{ ...buttonStyle, backgroundColor: currentPage === 1 ? '#eee' : 'white' }}
      >
        &larr; Previous
      </button>

      {pageNumbers.map(number => (
        <button 
          key={number} 
          onClick={() => onPageChange(number)}
          style={{ 
            ...buttonStyle,
            fontWeight: number === currentPage ? 'bold' : 'normal',
            backgroundColor: number === currentPage ? '#007bff' : 'white',
            color: number === currentPage ? 'white' : 'black',
            borderColor: number === currentPage ? '#007bff' : '#ccc',
          }}
        >
          {number}
        </button>
      ))}

      <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages}
        style={{ ...buttonStyle, backgroundColor: currentPage === totalPages ? '#eee' : 'white' }}
      >
        Next &rarr;
      </button>
      
      <p style={{ marginTop: '10px' }}>Trang **{currentPage}** trên **{totalPages}**</p>
    </div>
  );
};

export default Pagination;