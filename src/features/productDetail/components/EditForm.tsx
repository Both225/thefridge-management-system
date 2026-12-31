import { X } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { Product } from "../../../types/products";
import { useUpdateProduct } from "../hook/useUpdateProduct";

type EditFormProps = {
  product: Product;
  onClose: () => void;
};

type FormData = Omit<Product, "id" | "image" | "alt">;

export default function EditForm({ product, onClose }: EditFormProps) {
  const { updateProduct, isPending, error } = useUpdateProduct();

  const { name, category, price, stock_quantity, description } = product;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name,
      category,
      price,
      stock_quantity,
      description,
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await updateProduct(data);
      onClose();
    } catch (err) {
      console.error("Failed to update product:", err);
    }
  };

  return (
    <div className="relative">
      <div onClick={onClose} className="absolute top-1 -right-2 cursor-pointer">
        <X size={22} color="red" />
      </div>
      <p className="text-center text-[1.8rem] font-medium">Edit product</p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-160 flex-col space-y-3"
      >
        <div className="flex flex-col space-y-1">
          <label className="text-primary text-[1.4rem] font-medium">Name</label>
          <input
            {...register("name")}
            placeholder="Edit name"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-primary text-[1.4rem] font-medium">
            Category
          </label>
          <input
            {...register("category")}
            placeholder="Edit category"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-primary text-[1.4rem] font-medium">
            Price
          </label>
          <input
            {...register("price", {
              valueAsNumber: true,
              min: {
                value: 0.01,
                message: "Price must be atleast 0.01$",
              },
            })}
            type="number"
            step={"any"}
            placeholder="Edit price"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
          />
          {errors.price?.message && (
            <p className="text-[1.4rem] text-red-500">
              {errors.price?.message}
            </p>
          )}
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-primary text-[1.4rem] font-medium">
            Stock
          </label>
          <input
            {...register("stock_quantity", {
              valueAsNumber: true,
              min: {
                value: 1,
                message: "Stock quantity must atleast 1",
              },
            })}
            type="number"
            placeholder="Edit stock"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
          />
          {errors.stock_quantity?.message && (
            <p className="text-[1.4rem] text-red-500">
              {errors.stock_quantity.message}
            </p>
          )}
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-primary text-[1.4rem] font-medium">
            Description
          </label>
          <textarea
            {...register("description")}
            placeholder="Edit description"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
            rows={3}
          />
        </div>
        {error && (
          <p className="text-[1.4rem] text-red-500">{error.message}</p>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="bg-primary mt-3 w-[20rem] cursor-pointer self-center rounded-lg py-3 text-center text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "saving..." : "save"}
        </button>
      </form>
    </div>
  );
}
