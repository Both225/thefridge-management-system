import type { Product } from "../../../types/products";

import { Pencil, Trash2 } from "lucide-react";
import { formatMoney } from "../../../utils/functions/util";
import { Link } from "react-router";

type ProductProps = {
  product: Product;
};

export default function ProductItem({ product }: ProductProps) {
  const { id, name, price, stock_quantity, alt, image } = product;

  const isLowStock = stock_quantity <= 5;

  const isHighStock = stock_quantity >= 20;

  return (
    <li className="shadow-raised bg-surface cursor-pointer rounded-lg pb-6">
      <Link to={`/products/${id}`}>
        <div className="shadow-raised flex h-[10rem] items-center justify-center bg-white">
          <img
            src={image}
            alt={alt || ""}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="bg-surface space-y-2 px-6 py-3">
          <p className="leading-none font-medium">{name}</p>
          <p>
            price: <span className="font-medium">{formatMoney(price)}</span>
          </p>
          <p>
            stock:{" "}
            <span
              className={`${isLowStock ? "text-red-500" : ""}${isHighStock ? "text-primary" : ""} font-medium`}
            >
              {stock_quantity}
            </span>
          </p>
        </div>
        <div className="space-x-3 pl-6">
          <button className="bg-primary cursor-pointer rounded-md px-4 py-2">
            <Pencil size={18} color="white" />
          </button>
          <button className="cursor-pointer rounded-md bg-red-500 px-4 py-2">
            <Trash2 size={18} color="white" />
          </button>
        </div>
      </Link>
    </li>
  );
}
