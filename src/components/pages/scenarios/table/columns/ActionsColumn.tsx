"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye } from "lucide-react";
import { IScenario } from "@/lib/types/scenario";
import { useDialogControl } from "../../dialogs";
import { useRouter } from "next/navigation";

interface ActionsColumnProps {
  row: Row<IScenario>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const scenario = row.original;
  const { open } = useDialogControl();
  const router = useRouter();

  // Handler functions tự quản lý trong component
  const handleView = () => {
    router.push(`/dashboard/scenarios/${scenario._id}/nodes`);
  };

  const handleEdit = () => {
    open({
      name: "update-scenario",
      props: {
        scenario,
      },
    });
  };

  const handleDelete = () => {
    open({
      name: "delete-scenario",
      props: {
        scenario,
      },
    });
  };

  return (
    <div className="flex items-center justify-start space-x-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation(); // Ngăn event bubbling lên row
          handleView();
        }}
        className="h-8 w-8 cursor-pointer p-0 transition-colors hover:bg-blue-50 hover:text-blue-600"
        title="Xem các node"
      >
        <Eye className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation(); // Ngăn event bubbling lên row
          handleEdit();
        }}
        className="h-8 w-8 cursor-pointer p-0 transition-colors hover:bg-blue-50 hover:text-blue-600"
        title="Chỉnh sửa kịch bản"
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation(); // Ngăn event bubbling lên row
          handleDelete();
        }}
        className="h-8 w-8 cursor-pointer p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
        title="Xóa kịch bản"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
