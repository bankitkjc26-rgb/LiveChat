"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScenarioNodeForm } from "../../form/ScenarioNodeForm";
import { useUpdateScenarioNode } from "@/lib/queries/scenario-node";
import { IUpdateScenarioNodeRequest } from "@/lib/apis/scenario-node/updateScenarioNode.api";
import { IScenarioNode } from "@/lib/types/scenario-node";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface EditScenarioNodeDialogProps {
  scenarioNode: IScenarioNode;
}

export const EditScenarioNodeDialog = ({ scenarioNode }: EditScenarioNodeDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const updateScenarioNodeMutation = useUpdateScenarioNode();
  const dedupe = useDedupe();

  const handleUpdateScenarioNode = (data: Omit<IUpdateScenarioNodeRequest, "nodeId">) => {
    dedupe(() => {
      updateScenarioNodeMutation.mutate(
        {
          nodeId: scenarioNode._id,
          data,
        },
        {
          onSuccess: () => close(),
        },
      );
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa bước kịch bản</DialogTitle>
        </DialogHeader>
        <ScenarioNodeForm
          scenarioId={scenarioNode.scenarioId}
          initialScenarioNode={scenarioNode}
          onSubmit={handleUpdateScenarioNode}
          onCancel={close}
          isLoading={updateScenarioNodeMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
