"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormForm } from "../../form/FormForm";
import { useUpdateForm } from "@/lib/queries/form";
import { IUpdateFormRequest } from "@/lib/apis/form/updateForm.api";
import { IForm } from "@/lib/types/form";
import { useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface EditFormDialogProps {
  form: IForm;
}

export const EditFormDialog = ({ form }: EditFormDialogProps) => {
  const { close } = useDialogControl();
  const updateFormMutation = useUpdateForm();
  const dedupe = useDedupe();

  const handleUpdateForm = (data: IUpdateFormRequest) => {
    dedupe(() => {
      updateFormMutation.mutate(
        { id: form._id, data },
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
          <DialogTitle>Chỉnh sửa biểu mẫu</DialogTitle>
        </DialogHeader>
        <FormForm
          initialForm={form}
          onSubmit={handleUpdateForm}
          onCancel={close}
          isLoading={updateFormMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
