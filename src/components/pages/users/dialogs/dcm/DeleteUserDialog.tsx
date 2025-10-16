"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IUser } from "@/lib/types/user";
import { useDialog, useDialogControl } from "..";
import { useDeleteUser } from "@/lib/queries/user";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { AlertTriangle } from "lucide-react";

interface DeleteUserDialogProps {
  user: IUser;
}

export const DeleteUserDialog = ({ user }: DeleteUserDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const deleteUserMutation = useDeleteUser();
  const dedupe = useDedupe();

  const handleDeleteUser = () => {
    dedupe(() => {
      deleteUserMutation.mutate(user._id, {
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
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Xác nhận xóa người dùng
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-lg bg-red-50 p-4">
            <p className="text-sm text-gray-700">
              Bạn có chắc chắn muốn xóa người dùng <span className="font-semibold text-gray-900">{user.fullName}</span>?
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Tên đăng nhập: <span className="font-mono">{user.username}</span>
            </p>
            <p className="mt-1 text-xs text-red-600">⚠️ Hành động này không thể hoàn tác!</p>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="h-10 cursor-pointer px-6"
              disabled={deleteUserMutation.isPending}
            >
              Hủy
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDeleteUser}
              className="h-10 cursor-pointer px-6"
              disabled={deleteUserMutation.isPending}
            >
              {deleteUserMutation.isPending ? "Đang xóa..." : "Xóa người dùng"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
