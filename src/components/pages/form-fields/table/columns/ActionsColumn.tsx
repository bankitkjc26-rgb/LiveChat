"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { IFormField } from "@/lib/types/form-field";
import { useDialogControl } from "../../dialogs";

interface ActionsColumnProps {
  row: Row<IFormField>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const field = row.original;
  const { open } = useDialogControl();

  const handleEdit = () => {
    open({ name: "update-form-field", props: { field } });
  };

  const handleDelete = () => {
    open({ name: "delete-form-field", props: { field } });
  };

  return (
    <div className="flex items-center justify-start space-x-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleEdit}
        className="h-8 w-8 cursor-pointer p-0 transition-colors hover:bg-blue-50 hover:text-blue-600"
        title="Chỉnh sửa"
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        className="h-8 w-8 cursor-pointer p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
        title="Xóa"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
