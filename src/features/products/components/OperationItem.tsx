import { Select } from "antd";

import { useSearchParams } from "react-router";

type Value = {
  value: string;
  label: string;
};

type OperationItem = {
  text: string;
  field: string;
  options: Value[];
  handleChange: (value: string) => void;
};

export default function OperationItem({
  text,
  field,
  handleChange,
  options,
}: OperationItem) {
  const [searchParams] = useSearchParams();

  return (
    <div className="flex gap-4">
      <p>{text}</p>
      <Select
        value={searchParams.get(field)}
        placeholder={`select ${field}`}
        suffix={null}
        options={options}
        allowClear
        className="w-[16rem]"
        onChange={handleChange}
      />
    </div>
  );
}
