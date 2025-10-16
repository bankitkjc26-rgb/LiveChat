"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScenarioNodeForm } from "../../form/ScenarioNodeForm";
import { useCreateScenarioNode } from "@/lib/queries/scenario-node";
import { ICreateScenarioNodeRequest } from "@/lib/apis/scenario-node/createScenarioNode.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface CreateScenarioNodeDialogProps {
  scenarioId: string;
}

export const CreateScenarioNodeDialog = ({ scenarioId }: CreateScenarioNodeDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createScenarioNodeMutation = useCreateScenarioNode();
  const dedupe = useDedupe();

  const handleCreateScenarioNode = (data: Omit<ICreateScenarioNodeRequest, "scenarioId">) => {
    dedupe(() => {
      createScenarioNodeMutation.mutate(
        {
          ...data,
          scenarioId,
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
          <DialogTitle>Thêm bước kịch bản mới</DialogTitle>
        </DialogHeader>
        <ScenarioNodeForm
          scenarioId={scenarioId}
          onSubmit={handleCreateScenarioNode}
          onCancel={close}
          isLoading={createScenarioNodeMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
