"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IFormField } from "@/lib/types/form-field";
import { FieldNameColumn } from "./FieldNameColumn";
import { InputTypeColumn } from "./InputTypeColumn";
import { RequiredColumn } from "./RequiredColumn";
import { OrderColumn } from "./OrderColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IFormField>[] = [
  {
    accessorKey: "order",
    header: "Thứ tự",
    cell: ({ row }) => <OrderColumn row={row} />,
  },
  {
    accessorKey: "fieldName",
    header: "Tên trường",
    cell: ({ row }) => <FieldNameColumn row={row} />,
  },
  {
    accessorKey: "inputType",
    header: "Loại input",
    cell: ({ row }) => <InputTypeColumn row={row} />,
  },
  {
    accessorKey: "required",
    header: "Bắt buộc",
    cell: ({ row }) => <RequiredColumn row={row} />,
  },

  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => <ActionsColumn row={row} />,
  },
];
