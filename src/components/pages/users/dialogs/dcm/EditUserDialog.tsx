"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { IUser } from "@/lib/types/user";
import { UserForm } from "../../form/UserForm";
import { useDialog, useDialogControl } from "..";
import { useUpdateUser } from "@/lib/queries/user";
import { IUpdateUserRequest } from "@/lib/apis/user/updateUser.api";
import { useDedupe } from "@/lib/hooks/useDedupe";

interface EditUserDialogProps {
  user: IUser;
}

export const EditUserDialog = ({ user }: EditUserDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const updateUserMutation = useUpdateUser();
  const dedupe = useDedupe();

  const handleUpdateUser = (data: IUpdateUserRequest) => {
    dedupe(() => {
      updateUserMutation.mutate(
        {
          id: user._id,
          data,
        },
        {
          onSuccess: () => {
            close();
          },
        },
      );
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Sửa thông tin người dùng</DialogTitle>
        </DialogHeader>
        <UserForm
          initialUser={user}
          onSubmit={handleUpdateUser}
          onCancel={close}
          isLoading={updateUserMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
