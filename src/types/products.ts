// export type Product = Database["public"]["Tables"]["products"]["Row"];

// export type ProductList = {
//   products: Product[];
// };

export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  stock_quantity: number;
  image: string | undefined;
  alt: string | undefined;
};
