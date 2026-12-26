import { Select } from "antd";
import { useSearchParams } from "react-router";

type Value = {
  value: string;
  label: string;
};

const categoryValue: Value[] = [
  { value: "meat", label: "Meat" },
  { value: "vegetable", label: "Vegetable" },
  { value: "fish-seafood", label: "Fish & Seafood" },
  { value: "dairy", label: "Dairy" },
  { value: "rice", label: "Rice" },
  { value: "canned", label: "Canned" },
];

const sortByValue = [
  { value: "created_at-desc", label: "Oldest created" },
  { value: "created_at-asc", label: "Newest created" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "stock_quantity-asc", label: "Lowest stock" },
  { value: "stock_quantity-desc", label: "Highes stock" },
];

export default function OperationBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleCategoryChange = (value?: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set("category", value);
      else next.delete("category");
      next.set("page", "1");
      return next;
    });
  };

  const handleSortByChange = (value?: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set("sortBy", value);
      else next.delete("sortBy");
      next.set("page", "1");
      return next;
    });
  };

  return (
    <div className="mb-6 flex gap-4">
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
  );
}

type OperationItem = {
  text: string;
  field: string;
  options: Value[];
  handleChange: (value: string) => void;
};

function OperationItem({ text, field, handleChange, options }: OperationItem) {
  const [searchParams] = useSearchParams();

  return (
    <div className="flex gap-4">
      <p>{text}</p>
      <Select
        value={searchParams.get(field)}
        placeholder={`select ${field}`}
        suffixIcon={null}
        options={options}
        allowClear
        className="w-[16rem]"
        onChange={handleChange}
      />
    </div>
  );
}
