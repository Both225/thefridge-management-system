import { Route, Routes } from "react-router";

import AppLayout from "./layouts/AppLayout";

import Homepage from "./pages/Homepage";
import ProductsPage from "./pages/ProductsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index={true} path="/" element={<Homepage />} />
        <Route path="/products" element={<ProductsPage />} />
      </Route>
    </Routes>
  );
}
