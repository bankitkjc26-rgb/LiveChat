"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteForm } from "@/lib/queries/form";
import { IForm } from "@/lib/types/form";
import { useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface DeleteFormDialogProps {
  form: IForm;
}

export const DeleteFormDialog = ({ form }: DeleteFormDialogProps) => {
  const { close } = useDialogControl();
  const deleteFormMutation = useDeleteForm();
  const dedupe = useDedupe();

  const handleDeleteForm = () => {
    dedupe(() => {
      deleteFormMutation.mutate(form._id, {
        onSuccess: () => close(),
      });
    });
  };

  return (
    <Dialog open={true} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Xóa biểu mẫu</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            {`Bạn có chắc chắn muốn xóa biểu mẫu "${form.name}" không? Hành động này không thể hoàn tác.`}
          </p>
          <div className="flex justify-end space-x-3">
            <Button type="button" variant="outline" onClick={close} className="h-10 px-6">
              Hủy
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDeleteForm}
              disabled={deleteFormMutation.isPending}
              className="h-10 px-6"
            >
              {deleteFormMutation.isPending ? "Đang xóa..." : "Xóa"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
