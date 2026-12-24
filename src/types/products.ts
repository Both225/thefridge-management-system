export type Product = {
  product: {
    id: number;
    name: string;
    category: string;
    price: number;
    description?: string;
    stock_quantity: number;
    image: string;
    alt: string;
  };
};

export type ProductList = {
  products: Product["product"][];
};
