import { useParams } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Product } from "../../../types/products";

import { updateProduct as updateProductService } from "../services/productService";

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  const { id: rawId } = useParams();

  const id = Number(rawId);

  const {
    isPending,
    mutateAsync: updateProduct,
    error,
  } = useMutation({
    mutationKey: ["product", id],
    mutationFn: (newProduct: Partial<Product>) =>
      updateProductService({ id, newProduct }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["product", id],
      });
      console.log("Product updated successfully!");
    },
    onError: (error) => {
      console.error("Update failed:", error);
    },
  });

  return { isPending, updateProduct, error };
}
