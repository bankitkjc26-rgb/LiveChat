"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScenarioForm } from "../../form/ScenarioForm";
import { useUpdateScenario } from "@/lib/queries/scenario";
import { IUpdateScenarioRequest } from "@/lib/apis/scenario/updateScenario.api";
import { IScenario } from "@/lib/types/scenario";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface EditScenarioDialogProps {
  scenario: IScenario;
}

export const EditScenarioDialog = ({ scenario }: EditScenarioDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const updateScenarioMutation = useUpdateScenario();
  const dedupe = useDedupe();

  const handleUpdateScenario = (data: IUpdateScenarioRequest) => {
    dedupe(() => {
      updateScenarioMutation.mutate(
        { id: scenario._id, data },
        {
          onSuccess: () => close(),
        },
      );
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa kịch bản</DialogTitle>
        </DialogHeader>
        <ScenarioForm
          initialScenario={scenario}
          onSubmit={handleUpdateScenario}
          onCancel={close}
          isLoading={updateScenarioMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
