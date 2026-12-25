import { useState } from "react";
import { Link } from "react-router";

export default function Sidebar() {
  const [selectedTab, setSelectedTab] = useState<string | undefined>(undefined);

  return (
    <aside className="bg-surface shadow-raised col-start-1 col-end-2 row-start-2 row-end-3 ml-16 max-h-[70vh] rounded-lg px-8 py-6">
      <nav className="space-y-4">
        <NavItem href="/" tab={selectedTab} onSelect={setSelectedTab}>
          Dashboard
        </NavItem>
        <NavItem href="/products" tab={selectedTab} onSelect={setSelectedTab}>
          Products
        </NavItem>
        <NavItem
          href="/create-product"
          tab={selectedTab}
          onSelect={setSelectedTab}
        >
          Create Product
        </NavItem>
        <NavItem
          href="/sold-products"
          tab={selectedTab}
          onSelect={setSelectedTab}
        >
          Sold Products
        </NavItem>
        <NavItem href="/account" tab={selectedTab} onSelect={setSelectedTab}>
          Account
        </NavItem>
      </nav>
    </aside>
  );
}

type NavItemProps = {
  children: React.ReactNode;
  href: string;
  tab: string | undefined;
  onSelect: (tab: string) => void;
};

function NavItem({ children, href, tab, onSelect }: NavItemProps) {
  const isActive = href === tab;

  function handleSelect(tab: string) {
    onSelect(tab);
  }

  return (
    <li
      className={`t w-[20rem] list-none rounded-md px-6 py-4 ${isActive ? "bg-primary text-white" : "hover:bg-primary-light ransition-colors duration-200"}`}
    >
      <Link
        to={href}
        className="block w-full"
        onClick={() => handleSelect(href)}
      >
        {children}
      </Link>
    </li>
  );
}
