"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormForm } from "../../form/FormForm";
import { useCreateForm } from "@/lib/queries/form";
import { ICreateFormRequest } from "@/lib/apis/form/createForm.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

export const CreateFormDialog = () => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createFormMutation = useCreateForm();
  const dedupe = useDedupe();

  const handleCreateForm = (data: ICreateFormRequest) => {
    dedupe(() => {
      createFormMutation.mutate(data, {
        onSuccess: () => close(),
      });
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Thêm biểu mẫu mới</DialogTitle>
        </DialogHeader>
        <FormForm
          onSubmit={handleCreateForm}
          onCancel={close}
          isLoading={createFormMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
