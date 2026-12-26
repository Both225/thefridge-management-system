import type { Product } from "../../../types/products";
import ProductItem from "./ProductItem";

type ProductListProps = {
  products: Product[] | undefined;
};

export default function ProductList({ products }: ProductListProps) {
  if (products?.length === 0) {
    return (
      <div className="flex h-[40rem] w-full items-start justify-center pt-[5rem]">
        <p className="text-weak text-[2.4rem]">Product not found</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-6 gap-6">
      {products?.map((product) => (
        <ProductItem product={product} key={product.id} />
      ))}
    </ul>
  );
}
