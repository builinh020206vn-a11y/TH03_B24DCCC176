import React, { createContext, useReducer, useContext, ReactNode, Dispatch } from 'react';
import { ProductState, ProductAction } from '../types/context';
import { initialProducts } from '../data/initialProducts';
import { productReducer } from './productReducer';

interface ProductContextType extends ProductState {
  dispatch: Dispatch<ProductAction>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, { products: initialProducts });

  return (
    <ProductContext.Provider value={{ ...state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};