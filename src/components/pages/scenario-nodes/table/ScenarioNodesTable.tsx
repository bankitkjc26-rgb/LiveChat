"use client";

import { useMemo, useState } from "react";
import { useGetScenarioNodes } from "@/lib/queries/scenario-node";
import { columns } from "./columns";
import { TablePagination } from "@/components/shared/TablePagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  type ColumnDef,
} from "@tanstack/react-table";
import { IScenarioNode } from "@/lib/types/scenario-node";

interface ScenarioNodesTableProps {
  scenarioId: string;
}

export const ScenarioNodesTable = ({ scenarioId }: ScenarioNodesTableProps) => {
  const [pagination, setPagination] = useState({
    pageIndex: 0, // 0-based index
    pageSize: 10, // Items per page
  });

  // Data fetching với pagination
  const { data: scenarioNodes, isLoading } = useGetScenarioNodes({
    scenarioId,
    page: pagination.pageIndex + 1, // Convert to 1-based
    limit: pagination.pageSize,
  });

  // Column definitions
  const columnDefs = useMemo<ColumnDef<IScenarioNode>[]>(() => columns, []);

  // Table instance configuration
  const table = useReactTable({
    data: scenarioNodes?.items || [],
    columns: columnDefs,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
    // Server-side pagination
    manualPagination: true,
    pageCount: scenarioNodes?.pagination?.totalPage ?? -1,
  });

  // Loading State
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex h-64 items-center justify-center">
          <div className="text-lg text-gray-500">Đang tải dữ liệu...</div>
        </div>
      </div>
    );
  }

  // Empty State
  if (!scenarioNodes?.items || scenarioNodes.items.length === 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex h-64 items-center justify-center">
          <div className="text-lg text-gray-500">Không có bước kịch bản nào</div>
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
                  <TableHead key={header.id} className="px-6 py-4 font-semibold text-gray-700">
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
                  <TableCell key={cell.id} className="px-6 py-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {scenarioNodes?.pagination && scenarioNodes.pagination.totalPage > 1 && <TablePagination table={table} />}
    </div>
  );
};
