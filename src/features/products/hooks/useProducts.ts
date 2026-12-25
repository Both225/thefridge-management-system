import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productsService";

export function useProducts(page: number) {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products", page],
    queryFn: () => getProducts({ page }),
  });

  if (error) {
    throw error;
  }

  return { products, isLoading };
}
