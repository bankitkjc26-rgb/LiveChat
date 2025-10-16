import { ColumnDef } from "@tanstack/react-table";
import { IScenario } from "@/lib/types/scenario";
import { NameColumn } from "./NameColumn";
import { CodeColumn } from "./CodeColumn";
import { TagsColumn } from "./TagsColumn";
import { StatusColumn } from "./StatusColumn";
import { CreatedAtColumn } from "./CreatedAtColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IScenario>[] = [
  {
    accessorKey: "name",
    header: "Tên kịch bản",
    cell: ({ row }) => <NameColumn row={row} />,
  },
  {
    accessorKey: "code",
    header: "Mã kịch bản",
    cell: ({ row }) => <CodeColumn row={row} />,
  },
  {
    accessorKey: "tags",
    header: "Tags",
    cell: ({ row }) => <TagsColumn row={row} />,
  },
  {
    accessorKey: "isActive",
    header: "Trạng thái",
    cell: ({ row }) => <StatusColumn row={row} />,
  },
  {
    accessorKey: "createdAt",
    header: "Ngày tạo",
    cell: ({ row }) => <CreatedAtColumn row={row} />,
  },
  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => <ActionsColumn row={row} />,
  },
];
