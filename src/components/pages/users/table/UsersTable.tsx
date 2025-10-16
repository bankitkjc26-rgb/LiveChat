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
import { useGetUsers } from "@/lib/queries/user";
import { IUser } from "@/lib/types/user";
import { createUserColumns } from "./columns";
import { TablePagination } from "@/components/shared/TablePagination";
import { Loading } from "@/components/shared/Loading";

export const UsersTable = () => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const { data: users, isLoading } = useGetUsers({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
  });

  const columns = useMemo<ColumnDef<IUser>[]>(() => createUserColumns(), []);

  const table = useReactTable({
    data: users?.items || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
    // Server-side pagination
    manualPagination: true,
    pageCount: users?.pagination?.totalPage ?? -1,
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loading />
      </div>
    );
  }

  // Empty state
  if (!users?.items || users.items.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-medium text-gray-900">Không có dữ liệu người dùng</div>
          <div className="text-sm text-gray-500">Chưa có người dùng nào được tạo trong hệ thống</div>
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
                  <TableHead key={header.id} className={`px-6 py-4 font-semibold text-gray-700`}>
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
      {users?.pagination && users.pagination.totalPage > 1 && <TablePagination table={table} />}
    </div>
  );
};
