"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteScenarioNode } from "@/lib/queries/scenario-node";
import { IScenarioNode } from "@/lib/types/scenario-node";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { AlertTriangle } from "lucide-react";

interface DeleteScenarioNodeDialogProps {
  scenarioNode: IScenarioNode;
}

export const DeleteScenarioNodeDialog = ({ scenarioNode }: DeleteScenarioNodeDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const deleteScenarioNodeMutation = useDeleteScenarioNode();
  const dedupe = useDedupe();

  const handleDeleteScenarioNode = () => {
    dedupe(() => {
      deleteScenarioNodeMutation.mutate(
        {
          nodeId: scenarioNode._id,
        },
        {
          onSuccess: () => close(),
        },
      );
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <DialogTitle>Xóa bước kịch bản</DialogTitle>
          </div>
          <DialogDescription className="pt-2">
            {`Bạn có chắc chắn muốn xóa bước kịch bản "${scenarioNode.order}" không?`}
            <br />
            <br />
            Hành động này không thể hoàn tác và sẽ xóa vĩnh viễn bước kịch bản cùng với tất cả dữ liệu liên quan.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={close} className="h-10 px-6">
            Hủy
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDeleteScenarioNode}
            disabled={deleteScenarioNodeMutation.isPending}
            className="h-10 px-6"
          >
            {deleteScenarioNodeMutation.isPending ? "Đang xóa..." : "Xóa"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
