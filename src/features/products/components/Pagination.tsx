import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router";
import { PRODUCT_PER_PAGE } from "../../../utils/data";

type PaginationProps = {
  count: number | null;
};

export default function Pagination({ count }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;

  const totalPages = Math.ceil((count || 0) / PRODUCT_PER_PAGE);

  function onNextPage() {
    setSearchParams({ page: String(currentPage + 1) });
  }

  function onPrevPage() {
    setSearchParams({ page: String(currentPage - 1) });
  }

  if (currentPage === 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-6">
      <button
        onClick={() => onPrevPage()}
        disabled={currentPage === 1}
        className="hover:text-primary cursor-pointer border-none bg-transparent p-2 transition outline-none disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft size={22} />
      </button>

      <span className="text-lg font-medium">{currentPage}</span>

      <button
        onClick={() => onNextPage()}
        disabled={currentPage === totalPages}
        className="hover:text-primary cursor-pointer border-none bg-transparent p-2 transition outline-none disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
}
