"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScenarioForm } from "../../form/ScenarioForm";
import { useCreateScenario } from "@/lib/queries/scenario";
import { ICreateScenarioRequest } from "@/lib/apis/scenario/createScenario.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

export const CreateScenarioDialog = () => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createScenarioMutation = useCreateScenario();
  const dedupe = useDedupe();

  const handleCreateScenario = (data: ICreateScenarioRequest) => {
    dedupe(() => {
      createScenarioMutation.mutate(data, {
        onSuccess: () => close(),
      });
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Thêm kịch bản mới</DialogTitle>
        </DialogHeader>
        <ScenarioForm
          onSubmit={handleCreateScenario}
          onCancel={close}
          isLoading={createScenarioMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
