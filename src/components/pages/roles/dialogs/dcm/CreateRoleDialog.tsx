"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RoleForm } from "../../form/RoleForm";
import { useCreateRole } from "@/lib/queries/role";
import { ICreateRoleRequest } from "@/lib/apis/role/createRole.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

export const CreateRoleDialog = () => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createRoleMutation = useCreateRole();
  const dedupe = useDedupe();

  const handleCreateRole = (data: ICreateRoleRequest) => {
    dedupe(() => {
      createRoleMutation.mutate(data, {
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Thêm vai trò mới</DialogTitle>
        </DialogHeader>
        <RoleForm
          onSubmit={handleCreateRole}
          onCancel={handleClose}
          isLoading={createRoleMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
