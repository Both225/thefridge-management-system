import { Route, Routes } from "react-router";

// PAGE
import AppLayout from "./layouts/AppLayout";
import ProductsPage from "./pages/ProductsPage";
import Dashboard from "./pages/Dashboard";
import CreateProductPage from "./pages/CreateProductPage";
import SoldProductsPage from "./pages/SoldProductsPage";
import AccountPage from "./pages/AccountPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductDetailLayout from "./layouts/ProductDetailLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index={true} path="/" element={<Dashboard />} />
        <Route path="/products" element={<ProductsPage />} />

        <Route path="/create-product" element={<CreateProductPage />} />
        <Route path="/sold-products" element={<SoldProductsPage />} />
        <Route path="/account" element={<AccountPage />} />
      </Route>
      <Route element={<ProductDetailLayout />}>
        <Route path="/products/:id" element={<ProductDetailPage />} />
      </Route>
    </Routes>
  );
}
