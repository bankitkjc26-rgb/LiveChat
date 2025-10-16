"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { IBot } from "@/lib/types/bot";
import * as Dialog from "../../dialogs";

interface ActionsColumnProps {
  row: Row<IBot>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const bot = row.original;
  const { open } = Dialog.useDialogControl();

  // Handler function tự quản lý trong component
  const handleEdit = () => {
    open({
      name: "update-bot",
      props: { bot },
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
    </div>
  );
};
