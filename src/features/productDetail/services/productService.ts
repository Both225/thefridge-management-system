import { supabase } from "../../../lib/supabase";
import type { Product } from "../../../types/products";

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

type UpdateProduct = {
  id: number;
  newProduct: Partial<Product>;
};

export async function updateProduct({
  id,
  newProduct,
}: UpdateProduct): Promise<Product> {
  console.log("Updating product ID:", id);
  console.log("New product:", newProduct);

  const { data, error } = await supabase
    .from("products")
    .update(newProduct)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
