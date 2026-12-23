import { Link } from "react-router";

export default function Sidebar() {
  return (
    <aside className="col-start-1 col-end-2 row-start-2 row-end-3 border-r border-r-[#252b27b3] pr-8 pl-16">
      <nav className="space-y-4">
        <li className="w-[20rem] list-none rounded-lg bg-blue-500 px-6 py-4">
          <Link to={"/"} className="block w-full">
            Dashboard
          </Link>
        </li>
        <li className="w-[20rem] list-none rounded-lg bg-blue-500 px-6 py-4">
          <Link to={"/products"} className="block w-full">
            Products
          </Link>
        </li>
      </nav>
    </aside>
  );
}
