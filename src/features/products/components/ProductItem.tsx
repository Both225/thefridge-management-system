import type { Product } from "../../../types/products";

import { Pencil, Trash2 } from "lucide-react";

type ProductProps = {
  product: Product;
};

export default function ProductItem({ product }: ProductProps) {
  const { name, price, stock_quantity, alt } = product;

  return (
    <li className="shadow-raised bg-surface cursor-pointer rounded-lg pb-6">
      <div className="shadow-raised flex h-[10rem] items-center justify-center bg-white">
        <img
          src={"/assets/images/green-brocolli.jpg"}
          alt={alt || ""}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="bg-surface px-6 py-3">
        <p className="text-[1.8rem] font-medium">{name}</p>
        <p>price: {price}</p>
        <p>stock: {stock_quantity}</p>
      </div>
      <div className="space-x-3 pl-6">
        <button className="bg-primary cursor-pointer rounded-md px-4 py-2">
          <Pencil size={18} color="white" />
        </button>
        <button className="cursor-pointer rounded-md bg-red-500 px-4 py-2">
          <Trash2 size={18} color="white" />
        </button>
      </div>
    </li>
  );
}
