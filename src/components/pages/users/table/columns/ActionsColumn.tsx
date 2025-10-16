"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { IUser } from "@/lib/types/user";
import * as Dialog from "../../dialogs";

interface ActionsColumnProps {
  row: Row<IUser>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const user = row.original;
  const { open } = Dialog.useDialogControl();

  // Handler functions tự quản lý trong component
  const handleEdit = () => {
    open({
      name: "update-user",
      props: { user },
    });
  };

  const handleDelete = () => {
    open({
      name: "delete-user",
      props: { user },
    });
  };

  return (
    <div className="flex items-center justify-start space-x-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleEdit}
        className="h-8 w-8 cursor-pointer p-0 hover:bg-blue-50 hover:text-blue-600"
        title="Chỉnh sửa"
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        disabled={user.isDefault}
        className="h-8 w-8 cursor-pointer p-0 text-red-600 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
        title={user.isDefault ? "Không thể xóa người dùng mặc định" : "Xóa người dùng"}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
