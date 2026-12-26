import Title from "../components/Title";

import ProductList from "../features/products/components/ProductList";
import Pagination from "../features/products/components/Pagination";
import { useProducts } from "../features/products/hooks/useProducts";
import Loader from "../components/Loader";
import OperationBar from "../features/products/components/OperationBar";

export default function ProductsPage() {
  const { data, isLoading } = useProducts();

  if (isLoading || !data) return <Loader />;

  const { products, count } = data;

  return (
    <>
      <section className="space-y-4">
        <Title text="Products" />
        <OperationBar />
        <ProductList products={products} />
        <Pagination count={count} />
      </section>
    </>
  );
}
