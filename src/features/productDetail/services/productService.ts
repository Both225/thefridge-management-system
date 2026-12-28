import { supabase } from "../../../lib/supabase";

type GetProduct = {
  id: number;
};

export async function getProduct({ id }: GetProduct) {
  const { data: product, error } = await supabase
    .from("products")
    .select("id,name,category,price,stock_quantity,image,alt,description")
    .eq("id", id)
    .single();

  if (error) {
    throw error;
  }

  return product;
}
