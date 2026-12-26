import type { SubmitEventHandler } from "react";

import { Input } from "antd";
import { Search } from "lucide-react";

type SearchFieldProps = {
  value: string | undefined;
  onChange: (value: string) => void;
  handleSubmit: SubmitEventHandler<HTMLFormElement>;
  handleClear: () => void;
};

export default function SearchField({
  value,
  onChange,
  handleSubmit,
  handleClear,
}: SearchFieldProps) {
  return (
    <form onSubmit={handleSubmit}>
      <Input
        placeholder="Search products..."
        prefix={<Search size={18} className="text-gray-400" />}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="max-w-[34rem] rounded-lg px-4 py-2"
        allowClear
        onClear={handleClear}
      />
    </form>
  );
}
