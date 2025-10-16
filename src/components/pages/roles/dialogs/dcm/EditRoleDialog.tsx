"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RoleForm } from "../../form/RoleForm";
import { useUpdateRole } from "@/lib/queries/role";
import { IUpdateRoleRequest } from "@/lib/apis/role/updateRole.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IRole } from "@/lib/types/role";

interface EditRoleDialogProps {
  role: IRole;
}

export const EditRoleDialog = ({ role }: EditRoleDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const updateRoleMutation = useUpdateRole();
  const dedupe = useDedupe();

  const handleUpdateRole = (data: IUpdateRoleRequest) => {
    dedupe(() => {
      updateRoleMutation.mutate(
        { roleId: role._id, data },
        {
          onSuccess: () => {
            close();
          },
        },
      );
    });
  };

  const handleClose = () => {
    close();
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa vai trò</DialogTitle>
        </DialogHeader>
        <RoleForm
          initialRole={role}
          onSubmit={handleUpdateRole}
          onCancel={handleClose}
          isLoading={updateRoleMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
