import { useQuery } from "@tanstack/react-query";
import { getProduct } from "../services/productService";
import { useParams } from "react-router";

export function useProduct() {
  const { id: rawId } = useParams();

  const id = Number(rawId);

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct({ id }),
  });

  if (error) {
    throw error;
  }

  return { product, isLoading };
}
