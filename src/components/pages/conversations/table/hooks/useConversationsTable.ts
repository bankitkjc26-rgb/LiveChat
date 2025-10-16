"use client";

import { useMemo, useState } from "react";
import { useReactTable, getCoreRowModel, getPaginationRowModel, type ColumnDef } from "@tanstack/react-table";
import { useGetConversations } from "@/lib/queries/conversation";
import { EConversationStatus, IConversation } from "@/lib/types/conversations";
import { columns as columnsDef } from "../columns";

interface UseConversationsTableProps {
  status?: EConversationStatus;
}

export const useConversationsTable = ({ status }: UseConversationsTableProps = {}) => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const { data: conversations, isLoading } = useGetConversations({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    status,
  });

  const columns = useMemo<ColumnDef<IConversation>[]>(() => columnsDef, []);

  const table = useReactTable({
    data: conversations?.items || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
    manualPagination: true,
    pageCount: conversations?.pagination?.totalPage ?? -1,
  });

  return {
    table,
    isLoading,
    conversations,
    pagination,
  };
};
