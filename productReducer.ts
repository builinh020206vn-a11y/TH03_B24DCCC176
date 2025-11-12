import { ProductAction, ProductState } from '../types/context';
import { Product } from '../types/product';

export const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      const newProduct = { 
        ...action.payload as Product, 
        id: Date.now() 
      };
      return { products: [...state.products, newProduct] };

    case 'UPDATE_PRODUCT':
      const updatedProduct = action.payload as Product;
      return {
        products: state.products.map(p => 
          p.id === updatedProduct.id ? updatedProduct : p
        ),
      };

    case 'DELETE_PRODUCT':
      const productIdToDelete = action.payload as number;
      return {
        products: state.products.filter(p => p.id !== productIdToDelete),
      };

    default:
      return state;
  }
};