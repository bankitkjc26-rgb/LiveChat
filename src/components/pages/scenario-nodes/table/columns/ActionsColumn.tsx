"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { IScenarioNode } from "@/lib/types/scenario-node";
import { useDialogControl } from "../../dialogs";

interface ActionsColumnProps {
  row: Row<IScenarioNode>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const scenarioNode = row.original;
  const { open } = useDialogControl();

  // Handler functions tự quản lý trong component
  const handleEdit = () => {
    open({
      name: "update-scenario-node",
      props: {
        scenarioNode,
      },
    });
  };

  const handleDelete = () => {
    open({
      name: "delete-scenario-node",
      props: {
        scenarioNode,
      },
    });
  };

  return (
    <div className="flex items-center justify-start space-x-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleEdit}
        className="h-8 w-8 cursor-pointer p-0 transition-colors hover:bg-blue-50 hover:text-blue-600"
        title="Chỉnh sửa bước kịch bản"
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        className="h-8 w-8 cursor-pointer p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
        title="Xóa bước kịch bản"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};
