import { Pencil, Trash2 } from "lucide-react";
import type { Product } from "../../../types/products";
import { formatMoney } from "../../../utils/functions/util";
import { useState } from "react";
import EditModal from "./EditModal";
import EditForm from "./EditForm";

type ProductProps = {
  product: Product;
};

export default function DetailSection({ product }: ProductProps) {
  const { id, name, category, price, stock_quantity, image, alt, description } =
    product;

  const [isEdit, setIsEdit] = useState(false);

  return (
    <>
      <div className="space-y-8">
        <div>
          <p className="text-[2.2rem] font-medium tracking-wide">{name}</p>
          <p className="text-weak space-x-6">ID: {id}</p>
          <p className="text-weak">category: {category}</p>
          <p className="text-weak">Price: {formatMoney(price)}</p>
          <p className="text-weak space-x-6">Stock: {stock_quantity}</p>
          <p className="text-weak">Description: {description}</p>
        </div>
        <div className="flex gap-6">
          <button
            onClick={() => setIsEdit(true)}
            className="bg-primary shadow-raised flex w-[15rem] cursor-pointer items-center justify-center gap-2 rounded-lg py-3 tracking-wide text-white"
          >
            <span>
              <Pencil size={18} color="white" />
            </span>
            Edit
          </button>
          <button className="shadow-raised flex w-[15rem] cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-500 py-3 tracking-wide text-white">
            <span>
              <Trash2 size={18} color="white" />
            </span>
            Delete
          </button>
        </div>
      </div>
      {isEdit && (
        <EditModal onClose={() => setIsEdit(false)}>
          <EditForm product={product} onClose={() => setIsEdit(false)} />
        </EditModal>
      )}
    </>
  );
}
