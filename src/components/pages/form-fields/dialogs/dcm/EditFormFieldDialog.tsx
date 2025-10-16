"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormFieldForm } from "../../form/FormFieldForm";
import { useUpdateFormField } from "@/lib/queries/form-field";
import { IUpdateFormFieldRequest } from "@/lib/apis/form-field/updateFormField.api";
import { IFormField } from "@/lib/types/form-field";
import { useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface EditFormFieldDialogProps {
  field: IFormField;
}

export const EditFormFieldDialog = ({ field }: EditFormFieldDialogProps) => {
  const { close } = useDialogControl();
  const updateFormFieldMutation = useUpdateFormField();
  const dedupe = useDedupe();

  const handleUpdateFormField = (data: IUpdateFormFieldRequest) => {
    dedupe(() => {
      updateFormFieldMutation.mutate(
        { fieldId: field._id, data },
        {
          onSuccess: () => close(),
        },
      );
    });
  };

  return (
    <Dialog open={true} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa trường biểu mẫu</DialogTitle>
        </DialogHeader>
        <FormFieldForm
          initialField={field}
          onSubmit={handleUpdateFormField}
          onCancel={close}
          isLoading={updateFormFieldMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
