"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteScenario } from "@/lib/queries/scenario";
import { IScenario } from "@/lib/types/scenario";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { AlertTriangle } from "lucide-react";

interface DeleteScenarioDialogProps {
  scenario: IScenario;
}

export const DeleteScenarioDialog = ({ scenario }: DeleteScenarioDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const deleteScenarioMutation = useDeleteScenario();
  const dedupe = useDedupe();

  const handleDeleteScenario = () => {
    dedupe(() => {
      deleteScenarioMutation.mutate(scenario._id, {
        onSuccess: () => close(),
      });
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <DialogTitle>Xóa kịch bản</DialogTitle>
          </div>
          <DialogDescription className="pt-2">
            {`Bạn có chắc chắn muốn xóa kịch bản "${scenario.name}" không?`}
            <br />
            <br />
            Hành động này không thể hoàn tác và sẽ xóa vĩnh viễn kịch bản cùng với tất cả dữ liệu liên quan.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={close} className="h-10 px-6">
            Hủy
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDeleteScenario}
            disabled={deleteScenarioMutation.isPending}
            className="h-10 px-6"
          >
            {deleteScenarioMutation.isPending ? "Đang xóa..." : "Xóa"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
