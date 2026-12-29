import { X } from "lucide-react";
import { useForm } from "react-hook-form";

type EditFormProps = {
  onClose: () => void;
};

export default function EditForm({ onClose }: EditFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <div className="relative">
      <div onClick={onClose} className="absolute top-1 -right-2 cursor-pointer">
        <X size={22} color="red" />
      </div>
      <p className="text-center text-[1.8rem] font-medium">Edit product</p>
      <form className="flex w-[30rem] flex-col space-y-3">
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
            {...register("price")}
            placeholder="Edit price"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-primary text-[1.4rem] font-medium">
            Stock
          </label>
          <input
            {...register("stock")}
            placeholder="Edit stock"
            className="border-weak focus:outline-primary rounded-lg border px-5 py-3"
          />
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
        <button className="bg-primary w-[15rem] cursor-pointer self-center rounded-lg py-3 text-center text-white">
          save
        </button>
      </form>
    </div>
  );
}
