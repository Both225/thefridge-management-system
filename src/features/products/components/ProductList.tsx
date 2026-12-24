import type { ProductList } from "../../../types/products";

import ProductItem from "./ProductItem";

export default function ProductList({ products }: ProductList) {
  return (
    <ul className="grid grid-cols-6">
      {products.map((product) => (
        <ProductItem product={product} key={product.id} />
      ))}
    </ul>
  );
}
