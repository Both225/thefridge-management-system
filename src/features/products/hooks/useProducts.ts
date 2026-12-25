import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productsService";
import { useSearchParams } from "react-router";

export function useProducts() {
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  const { data, isLoading, error } = useQuery({
    queryKey: ["products", page],
    queryFn: () => getProducts({ page }),
  });

  if (error) {
    throw error;
  }

  return { data, isLoading };
}
