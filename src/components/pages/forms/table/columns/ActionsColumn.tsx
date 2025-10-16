"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye } from "lucide-react";
import { IForm } from "@/lib/types/form";
import { useDialogControl } from "../../dialogs";
import { useRouter } from "next/navigation";

interface ActionsColumnProps {
  row: Row<IForm>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const form = row.original;
  const { open } = useDialogControl();
  const router = useRouter();

  const handleView = () => {
    router.push(`/dashboard/forms/${form._id}/form-fields`);
  };

  const handleEdit = () => {
    open({ name: "update-form", props: { form } });
  };

  const handleDelete = () => {
    open({ name: "delete-form", props: { form } });
  };

  return (
    <div className="flex items-center justify-start space-x-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleView}
        className="h-8 w-8 cursor-pointer p-0 transition-colors hover:bg-blue-50 hover:text-blue-600"
        title="Xem trường biểu mẫu"
      >
        <Eye className="h-4 w-4" />
      </Button>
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
