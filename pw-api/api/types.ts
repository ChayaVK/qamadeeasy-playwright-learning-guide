// #region types
export interface Product {
  id: number;
  name: string;
  brand: string;
  category: 'Phones' | 'Laptops' | 'Audio' | 'Wearables' | 'Accessories';
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  specs: Record<string, string>;
  image: string;
  createdAt: string;
}

export interface ProductPage {
  items: Product[];
  page: number;
  limit: number;
  total: number;
  pages: number;
}
// #endregion
