"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IConversation } from "@/lib/types/conversations";
import { X } from "lucide-react";
import { useRejectInvitation } from "@/lib/queries/conversation";

interface RejectInvitationDialogProps {
  conversation: IConversation;
}

export const RejectInvitationDialog = ({ conversation }: RejectInvitationDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const dedupe = useDedupe();
  const rejectInvitationMutation = useRejectInvitation();

  const handleRejectInvitation = () => {
    dedupe(() => {
      rejectInvitationMutation.mutate(conversation._id, {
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
            <X className="h-5 w-5 text-red-500" />
            <DialogTitle>Từ chối mời</DialogTitle>
          </div>
          <DialogDescription>
            {`Bạn có chắc chắn muốn từ chối tham gia hỗ trợ cuộc trò chuyện với khách hàng "${conversation.visitor.fullName}"?`}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="h-10 px-6"
            disabled={rejectInvitationMutation.isPending}
          >
            Hủy
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleRejectInvitation}
            className="h-10 px-6"
            disabled={rejectInvitationMutation.isPending}
          >
            {rejectInvitationMutation.isPending ? "Đang xử lý..." : "Từ chối"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
