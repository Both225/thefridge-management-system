import type { Product } from "../../../types/products";
import { formatMoney } from "../../../utils/functions/util";

type ProductProps = {
  product: Product;
};

export default function DetailSection({ product }: ProductProps) {
  const { id, name, category, price, stock_quantity, image, alt, description } =
    product;

  return (
    <div className="space-y-2">
      <p className="text-[2.2rem] font-medium tracking-wide">{name}</p>
      <p className="text-weak space-x-6">ID: {id}</p>
      <p className="text-weak">category: {category}</p>
      <p className="text-weak">Price: {formatMoney(price)}</p>
      <p className="text-weak space-x-6">Stock: {stock_quantity}</p>
      <p className="text-weak">Description: {description}</p>
    </div>
  );
}
