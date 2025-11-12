import { Product } from './product';

export type ActionType = 'ADD_PRODUCT' | 'UPDATE_PRODUCT' | 'DELETE_PRODUCT';

export interface ProductAction {
  type: ActionType;
  payload: Product | number; 
}

export interface ProductState {
  products: Product[];
}