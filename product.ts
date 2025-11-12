export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác' | '';

export interface Product {
  id: number;
  ten: string;
  danhMuc: Category;
  gia: number;       
  soLuong: number;  
  moTa: string;
}
export interface ProductFormState {
  id?: number;
  ten: string;
  danhMuc: Category | '';
  gia: string;
  soLuong: string; 
  moTa: string;
}
export type ProductData = Omit<Product, 'id'> & { id?: number };

export interface ProductError {
  ten?: string;
  danhMuc?: string;
  gia?: string;       
  soLuong?: string; 
  moTa?: string;
}