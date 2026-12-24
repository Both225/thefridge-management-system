import { Route, Routes } from "react-router";

// PAGE
import AppLayout from "./layouts/AppLayout";
import ProductsPage from "./pages/ProductsPage";
import Dashboard from "./pages/Dashboard";
import CreateProductPage from "./pages/CreateProductPage";
import SoldProductsPage from "./pages/SoldProductsPage";
import AccountPage from "./pages/AccountPage";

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
    </Routes>
  );
}
