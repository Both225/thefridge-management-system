import type { Database } from "./database.types";

export type Product = Database["public"]["Tables"]["products"]["Row"];

export type ProductList = {
  products: Product[];
};
