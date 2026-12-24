import { useEffect, useState } from "react";
import type { Product } from "../../../types/products";

import ProductItem from "./ProductItem";
import { getProducts } from "../services/productsService";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchProduct() {
      const products = await getProducts();

      setProducts(products);
    }

    fetchProduct();
  }, [products]);

  return (
    <ul className="grid grid-cols-6">
      {products?.map((product) => (
        <ProductItem product={product} key={product.id} />
      ))}
    </ul>
  );
}
