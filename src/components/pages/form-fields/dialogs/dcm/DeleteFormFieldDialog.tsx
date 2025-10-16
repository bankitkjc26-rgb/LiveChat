"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteFormField } from "@/lib/queries/form-field";
import { IFormField } from "@/lib/types/form-field";
import { useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface DeleteFormFieldDialogProps {
  field: IFormField;
}

export const DeleteFormFieldDialog = ({ field }: DeleteFormFieldDialogProps) => {
  const { close } = useDialogControl();
  const deleteFormFieldMutation = useDeleteFormField();
  const dedupe = useDedupe();

  const handleDeleteFormField = () => {
    dedupe(() => {
      deleteFormFieldMutation.mutate(
        { fieldId: field._id },
        {
          onSuccess: () => close(),
        },
      );
    });
  };

  return (
    <Dialog open={true} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Xóa trường biểu mẫu</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            {`Bạn có chắc chắn muốn xóa trường biểu mẫu "${field.label}" không? Hành động này không thể hoàn tác.`}
          </p>
          <div className="flex justify-end space-x-3">
            <Button type="button" variant="outline" onClick={close} className="h-10 px-6">
              Hủy
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDeleteFormField}
              disabled={deleteFormFieldMutation.isPending}
              className="h-10 px-6"
            >
              {deleteFormFieldMutation.isPending ? "Đang xóa..." : "Xóa"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
