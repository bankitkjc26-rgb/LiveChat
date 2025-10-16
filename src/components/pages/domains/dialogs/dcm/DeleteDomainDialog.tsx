"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteDomain } from "@/lib/queries/domain";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IDomain } from "@/lib/types/domain";
import { AlertTriangle } from "lucide-react";

interface DeleteDomainDialogProps {
  domain: IDomain;
}

export const DeleteDomainDialog = ({ domain }: DeleteDomainDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const deleteDomainMutation = useDeleteDomain();
  const dedupe = useDedupe();

  const handleDeleteDomain = () => {
    dedupe(() => {
      deleteDomainMutation.mutate(domain._id, {
        onSuccess: () => {
          close();
        },
      });
    });
  };

  const handleClose = () => {
    close();
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <DialogTitle>Xóa domain</DialogTitle>
          </div>
          <DialogDescription>
            {`Bạn có chắc chắn muốn xóa domain "${domain.name}" không? Hành động này không thể hoàn tác.`}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="h-10 px-6"
            disabled={deleteDomainMutation.isPending}
          >
            Hủy
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDeleteDomain}
            className="h-10 px-6"
            disabled={deleteDomainMutation.isPending}
          >
            {deleteDomainMutation.isPending ? "Đang xóa..." : "Xóa"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
