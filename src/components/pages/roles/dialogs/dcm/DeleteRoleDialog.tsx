"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteRole } from "@/lib/queries/role";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IRole } from "@/lib/types/role";
import { AlertTriangle } from "lucide-react";

interface DeleteRoleDialogProps {
  role: IRole;
}

export const DeleteRoleDialog = ({ role }: DeleteRoleDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const deleteRoleMutation = useDeleteRole();
  const dedupe = useDedupe();

  const handleDeleteRole = () => {
    dedupe(() => {
      deleteRoleMutation.mutate(role._id, {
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
            <DialogTitle>Xóa vai trò</DialogTitle>
          </div>
          <DialogDescription>
            {`Bạn có chắc chắn muốn xóa vai trò "${role.name}" không? Hành động này không thể hoàn tác.`}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="h-10 px-6"
            disabled={deleteRoleMutation.isPending}
          >
            Hủy
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDeleteRole}
            className="h-10 px-6"
            disabled={deleteRoleMutation.isPending || role.isDefault}
            title={role.isDefault ? "Không thể xóa vai trò mặc định" : "Xóa vai trò"}
          >
            {deleteRoleMutation.isPending ? "Đang xóa..." : "Xóa"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
