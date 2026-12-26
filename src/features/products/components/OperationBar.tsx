import { useSearchParams } from "react-router";

import { categoryValue, sortByValue } from "../../../utils/products/util";

import SearchField from "../../../components/SearchField";

import OperationItem from "./OperationItem";
import { useState, type SubmitEventHandler } from "react";

export default function OperationBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchValue, setSearchValue] = useState<string | null>();

  const handleCategoryChange = (value?: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set("category", value);
        next.delete("search");
      } else next.delete("category");
      next.set("page", "1");
      return next;
    });
  };

  const handleSortByChange = (value?: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set("sortBy", value);
        next.delete("search");
      } else next.delete("sortBy");
      next.set("page", "1");
      return next;
    });
  };

  const handleSearchSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (searchValue?.trim()) {
        next.set("search", searchValue.trim());
        next.delete("category");
        next.delete("sortBy");
      }

      next.set("page", "1");

      return next;
    });
  };

  const handleClear = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.delete("search");
      next.set("page", "1");
      return next;
    });
  };

  return (
    <div className="mb-6 flex justify-between gap-4">
      <div className="flex gap-4">
        <OperationItem
          text="Category"
          field="category"
          handleChange={handleCategoryChange}
          options={categoryValue}
        />
        <OperationItem
          text="SortBy"
          field="sortBy"
          handleChange={handleSortByChange}
          options={sortByValue}
        />
      </div>
      <SearchField
        value={searchValue || searchParams.get("search") || undefined}
        onChange={setSearchValue}
        handleSubmit={handleSearchSubmit}
        handleClear={handleClear}
      />
    </div>
  );
}
