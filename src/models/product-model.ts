export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export const products: Product[] = [
  { id: "1", name: "Teh botol 500ml", price: 7800, stock: 50 },
  { id: "2", name: "Sari Roti Coklat", price: 12000, stock: 35 },
  { id: "3", name: "Milo Kaleng", price: 43200, stock: 12 },
];
