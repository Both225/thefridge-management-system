import ProductImage from "../features/productDetail/components/ProductImage";
import DetailSection from "../features/productDetail/components/DetailSection";
import { useProduct } from "../features/productDetail/hook/useProduct";
import Loader from "../components/Loader";

export default function ProductDetailPage() {
  const { product, isLoading } = useProduct();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="shadow-raised bg-surface h-full w-full grid-cols-[600px_1fr] grid-rows-1 rounded-lg px-8 py-12">
      {product && (
        <div className="flex gap-12">
          <ProductImage product={product} />
          <DetailSection product={product} />
        </div>
      )}
    </div>
  );
}
