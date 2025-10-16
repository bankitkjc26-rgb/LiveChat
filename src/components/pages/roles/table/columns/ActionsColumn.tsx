"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { IRole } from "@/lib/types/role";
import * as Dialog from "../../dialogs";

interface ActionsColumnProps {
  row: Row<IRole>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const role = row.original;
  const { open } = Dialog.useDialogControl();

  // Handler functions tự quản lý trong component
  const handleEdit = () => {
    open({
      name: "update-role",
      props: {
        role,
      },
    });
  };

  const handleDelete = () => {
    open({
      name: "delete-role",
      props: {
        role,
      },
    });
  };

  return (
    <div className="flex items-center justify-end space-x-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleEdit}
        className="h-8 w-8 cursor-pointer p-0 transition-colors hover:bg-blue-50 hover:text-blue-600"
        title="Chỉnh sửa vai trò"
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        disabled={role.isDefault}
        className="h-8 w-8 cursor-pointer p-0 text-red-600 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        title={role.isDefault ? "Không thể xóa vai trò mặc định" : "Xóa vai trò"}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
