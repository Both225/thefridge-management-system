import type { Product } from "../../../types/products";

type ProductProps = {
  product: Product;
};

export default function ProductImage({ product }: ProductProps) {
  const { image, alt } = product;

  return (
    <div className="h-120 w-100">
      <img src={image} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}
