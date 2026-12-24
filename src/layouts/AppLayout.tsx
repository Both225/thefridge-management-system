import { Outlet } from "react-router";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  return (
    <div className="grid h-screen w-screen grid-cols-[min-content_1fr] grid-rows-[min-content_1fr_min-content] gap-x-12 gap-y-8">
      <Header />
      <Sidebar />
      <main className="col-start-2 col-end-3 row-start-2 row-end-3 h-[75vh]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
