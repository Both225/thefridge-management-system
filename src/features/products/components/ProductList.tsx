import type { Product } from "../../../types/products";
import ProductItem from "./ProductItem";

type ProductListProps = {
  products: Product[] | undefined;
};

export default function ProductList({ products }: ProductListProps) {
  return (
    <ul className="grid grid-cols-6 gap-6">
      {products?.map((product) => (
        <ProductItem product={product} key={product.id} />
      ))}
    </ul>
  );
}
