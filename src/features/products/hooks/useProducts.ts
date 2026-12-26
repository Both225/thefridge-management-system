import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productsService";
import { useSearchParams } from "react-router";

export function useProducts() {
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  const category = searchParams.get("category");

  const sortByRaw = searchParams.get("sortBy");

  const result = sortByRaw?.split("-") || "price-asc".split("-");

  const [field, direction] = result;

  const sortBy = { field, direction };

  const { data, isLoading, error } = useQuery({
    queryKey: ["products", page, category, sortBy],
    queryFn: () => getProducts({ page, category, sortBy }),
  });

  if (error) {
    throw error;
  }

  return { data, isLoading };
}
