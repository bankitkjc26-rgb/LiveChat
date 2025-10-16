"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserForm } from "../../form/UserForm";
import { useCreateUser } from "@/lib/queries/user";
import { ICreateUserRequest } from "@/lib/apis/user/createUser.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

export const CreateUserDialog = () => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createUserMutation = useCreateUser();
  const dedupe = useDedupe();

  const handleCreateUser = (data: ICreateUserRequest) => {
    dedupe(() => {
      createUserMutation.mutate(data, {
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
          <DialogTitle>Thêm người dùng mới</DialogTitle>
        </DialogHeader>
        <UserForm
          onSubmit={handleCreateUser}
          onCancel={handleClose}
          isLoading={createUserMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
