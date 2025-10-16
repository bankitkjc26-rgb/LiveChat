"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormFieldForm } from "../../form/FormFieldForm";
import { useCreateFormField } from "@/lib/queries/form-field";
import { ICreateFormFieldRequest } from "@/lib/apis/form-field/createFormField.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface CreateFormFieldDialogProps {
  formId: string;
}

export const CreateFormFieldDialog = ({ formId }: CreateFormFieldDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createFormFieldMutation = useCreateFormField();
  const dedupe = useDedupe();

  const handleCreateFormField = (data: Omit<ICreateFormFieldRequest, "formId">) => {
    dedupe(() => {
      createFormFieldMutation.mutate(
        { ...data, formId },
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
          <DialogTitle>Thêm trường biểu mẫu mới</DialogTitle>
        </DialogHeader>
        <FormFieldForm
          onSubmit={handleCreateFormField}
          onCancel={close}
          isLoading={createFormFieldMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
