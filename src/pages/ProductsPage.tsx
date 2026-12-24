import type { Product } from "../types/products";

import Title from "../components/Title";

import ProductList from "../features/products/components/ProductList";

const products: Product["product"][] = [
  {
    id: 1,
    name: "beef",
    category: "meat",
    price: 12,
    stock_quantity: 5,
    image: "",
    alt: "testing",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Title text="Products" />
      <ProductList products={products} />
    </>
  );
}
