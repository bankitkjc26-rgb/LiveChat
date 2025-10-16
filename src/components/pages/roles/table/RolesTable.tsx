"use client";

import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetRoles } from "@/lib/queries/role";
import { IRole } from "@/lib/types/role";
import { columns } from "./columns";
import { TablePagination } from "../../../shared/TablePagination";

export const RolesTable = () => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const { data: roles, isLoading } = useGetRoles({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
  });

  // Tạo columns không cần dialog control
  const columnDefs = useMemo<ColumnDef<IRole>[]>(() => columns, []);

  // Tạo table instance với pagination
  const table = useReactTable({
    data: roles?.items || [],
    columns: columnDefs,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
    // Server-side pagination
    manualPagination: true,
    pageCount: roles?.pagination?.totalPage ?? -1,
  });

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex h-64 items-center justify-center">
          <div className="text-lg text-gray-500">Đang tải dữ liệu...</div>
        </div>
      </div>
    );
  }

  if (!roles?.items || roles.items.length === 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex h-64 items-center justify-center">
          <div className="text-lg text-gray-500">Không có dữ liệu vai trò</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-b border-gray-100 bg-gray-50/50">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={`px-6 py-4 font-semibold text-gray-700 ${header.id === "actions" ? "text-right" : ""}`}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row, index) => (
              <TableRow
                key={row.id}
                className={`border-b border-gray-50 transition-colors duration-200 hover:bg-gray-50/30 ${
                  index === table.getRowModel().rows.length - 1 ? "border-b-0" : ""
                }`}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={`px-6 py-4 ${cell.column.id === "actions" ? "text-right" : ""}`}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {roles?.pagination && roles.pagination.totalPage > 1 && <TablePagination table={table} />}
    </div>
  );
};
