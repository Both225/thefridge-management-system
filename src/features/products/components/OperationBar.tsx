import { Dropdown } from "antd";

export default function OperationBar() {
  return (
    <div className="flex gap-4">
      <div>
        <p>Category</p>
        <Dropdown></Dropdown>
      </div>
    </div>
  );
}
