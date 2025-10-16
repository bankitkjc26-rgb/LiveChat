"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Table } from "@tanstack/react-table";

interface TablePaginationProps<T> {
  table: Table<T>;
}

export const TablePagination = <T,>({ table }: TablePaginationProps<T>) => {
  const currentPage = table.getState().pagination.pageIndex + 1;
  const totalPages = table.getPageCount();
  const canPreviousPage = table.getCanPreviousPage();
  const canNextPage = table.getCanNextPage();

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Hiển thị trang <span className="font-medium text-gray-900">{currentPage}</span> trong tổng số{" "}
          <span className="font-medium text-gray-900">{totalPages}</span> trang
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            disabled={!canPreviousPage}
            onClick={() => table.previousPage()}
            className="h-9 border-gray-200 px-4 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Trang trước
          </Button>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Trang</span>
            <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1 text-sm font-medium text-gray-900">
              {currentPage}
            </div>
            <span className="text-sm text-gray-500">của {totalPages}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={!canNextPage}
            onClick={() => table.nextPage()}
            className="h-9 border-gray-200 px-4 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Trang sau
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
