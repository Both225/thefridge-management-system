import { supabase } from "../../../lib/supabase";
import { PRODUCT_PER_PAGE } from "../../../utils/data";

type SortBy = {
  field: string;
  direction: string;
};

type getProduct = {
  page: number;
  category: string | null;
  sortBy: SortBy;
  search: string | null;
};

export async function getProducts({
  page,
  category,
  sortBy,
  search,
}: getProduct) {
  const from = (page - 1) * PRODUCT_PER_PAGE;
  const to = from + PRODUCT_PER_PAGE - 1;

  const query = supabase
    .from("products")
    .select("id,name,category,price,stock_quantity,image,alt,description", {
      count: "exact",
    })
    .range(from, to);

  if (category) {
    query.eq("category", category);
  }

  if (sortBy) {
    query.order(sortBy.field, { ascending: sortBy.direction === "asc" });
  }

  if (search) {
    query.ilike("name", `%${search}%`);
  }

  const { data: products, count, error } = await query;

  if (error) {
    throw error;
  }

  return { products, count };
}
