"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Props {
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  onPageChange: (
    page: number
  ) => void;
}

export default function HistoryPagination({
  page,
  totalPages,
  hasNext,
  hasPrevious,
  onPageChange,
}: Props) {

  console.log(page,totalPages,hasNext,hasPrevious)

  return (
    <div className="mt-8 flex items-center justify-between rounded-3xl bg-white p-6 shadow-sm">

      <button
        disabled={!hasPrevious}
        onClick={() =>
          onPageChange(
            page - 1
          )
        }
        className="flex items-center gap-2 border rounded-xl px-4 py-2 disabled:opacity-50"
      >
        <ChevronLeft size={16} />
        Previous
      </button>

      <span>
        Page {page} of{" "}
        {totalPages}
      </span>

      <button
        disabled={!hasNext}
        onClick={() =>
          onPageChange(
            page + 1
          )
        }
        className="flex items-center gap-2 border rounded-xl px-4 py-2 disabled:opacity-50"
      >
        Next
        <ChevronRight size={16} />
      </button>

    </div>
  );
}