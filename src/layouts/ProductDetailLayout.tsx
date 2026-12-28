import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ProductDetailLayout() {
  return (
    <div className="grid h-screen w-screen grid-cols-1 grid-rows-[min-content_1fr_min-content]">
      <Header />
      <main className="w-full px-[20rem] py-[4rem]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
