"use client";

import { flexRender } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TablePagination } from "../../../shared/TablePagination";
import { Loading } from "../../../shared/Loading";
import { MessageCircle } from "lucide-react";
import { EConversationStatus } from "@/lib/types/conversations";
import { useConversationsTable } from "./hooks/useConversationsTable";
import { useRouter } from "next/navigation";

interface ConversationsTableContainerProps {
  status?: EConversationStatus;
}

const ConversationsTableContent = ({ status }: ConversationsTableContainerProps) => {
  const { table, isLoading, conversations } = useConversationsTable({ status });
  const router = useRouter();

  // Column styles mapping
  const columnStyles = {
    visitor: "max-w-64 min-w-64",
    agent: "max-w-64 min-w-64",
    status: "w-32",
    lastMessage: "max-w-50 min-w-50",
    actions: "w-32",
  };

  const getColumnClassName = (columnId: string, isHeader = false) => {
    const baseClasses = isHeader ? "px-6 py-4 font-semibold whitespace-nowrap text-gray-700" : "px-6 py-4";
    const columnClass = columnStyles[columnId as keyof typeof columnStyles] || "";
    return `${baseClasses} ${columnClass}`.trim();
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex h-64 items-center justify-center">
            <Loading />
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (!conversations?.items || conversations.items.length === 0) {
    return (
      <div className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex h-64 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <MessageCircle className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="mb-2 text-lg font-medium text-gray-900">
                {status ? `Không có cuộc trò chuyện nào với trạng thái "${status}"` : "Không có cuộc trò chuyện nào"}
              </h3>
              <p className="text-sm text-gray-500">
                {status
                  ? "Các cuộc trò chuyện với trạng thái này sẽ hiển thị ở đây"
                  : "Các cuộc trò chuyện sẽ hiển thị ở đây khi có dữ liệu"}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Có dữ liệu - hiển thị table
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Scroll container cho table */}
        <div className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="border-b border-gray-100 bg-gray-50/50">
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className={getColumnClassName(header.id, true)}>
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
                  className={`cursor-pointer border-b border-gray-50 transition-colors duration-200 hover:bg-gray-50/30 ${
                    index === table.getRowModel().rows.length - 1 ? "border-b-0" : ""
                  }`}
                  onClick={() => {
                    const conversationId = row.original._id;
                    const isArchive = row.original.status === EConversationStatus.DONE;
                    router.push(`/dashboard/chat${isArchive ? "-archive" : ""}?conversationId=${conversationId}`);
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={getColumnClassName(cell.column.id)}>
                      <div className="truncate">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {conversations?.pagination && conversations.pagination.totalPage > 1 && <TablePagination table={table} />}
    </div>
  );
};

export const ConversationsTableContainer = ({ status }: ConversationsTableContainerProps) => {
  return <ConversationsTableContent status={status} />;
};
