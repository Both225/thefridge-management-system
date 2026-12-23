import { Outlet } from "react-router";

import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="grid h-screen w-screen grid-cols-[min-content_1fr] grid-rows-[min-content_1fr_min-content] gap-x-6 gap-y-8">
      <Header />
      <Sidebar />
      <main className="col-start-2 col-end-3 row-start-2 row-end-3">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
