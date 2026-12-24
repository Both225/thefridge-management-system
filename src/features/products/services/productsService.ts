import { supabase } from "../../../lib/supabase";

export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("id,name,category,price,stock_quantity,image,alt,description");

  if (error) {
    throw error;
  }

  return data || [];
}
