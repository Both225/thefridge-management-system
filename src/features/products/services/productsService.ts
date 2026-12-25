import { supabase } from "../../../lib/supabase";
import { PRODUCT_PER_PAGE } from "../../../utils/data";

type getProduct = {
  page: number;
};

export async function getProducts({ page }: getProduct) {
  const from = (page - 1) * PRODUCT_PER_PAGE;
  const to = from + PRODUCT_PER_PAGE - 1;

  const {
    data: products,
    count,
    error,
  } = await supabase
    .from("products")
    .select("id,name,category,price,stock_quantity,image,alt,description", {
      count: "exact",
    })
    .range(from, to);

  if (error) {
    throw error;
  }

  return { products, count };
}
