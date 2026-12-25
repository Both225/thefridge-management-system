import { useState } from "react";
import type { Product } from "../types/products";

import Title from "../components/Title";

import ProductList from "../features/products/components/ProductList";
import Pagination from "../features/products/components/Pagination";
import { useProducts } from "../features/products/hooks/useProducts";
import Loader from "../components/Loader";

export default function ProductsPage() {
  const [page, setPage] = useState(1);

  const { products, isLoading } = useProducts(page);

  if (isLoading) return <Loader />;

  return (
    <>
      <Title text="Products" />
      <ProductList products={products} />
      <Pagination />
    </>
  );
}
