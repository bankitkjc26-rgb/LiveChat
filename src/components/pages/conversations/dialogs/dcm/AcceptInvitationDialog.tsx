"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IConversation } from "@/lib/types/conversations";
import { Check } from "lucide-react";
import { useAcceptInvitation } from "@/lib/queries/conversation";

interface AcceptInvitationDialogProps {
  conversation: IConversation;
}

export const AcceptInvitationDialog = ({ conversation }: AcceptInvitationDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const dedupe = useDedupe();
  const acceptInvitationMutation = useAcceptInvitation();

  const handleAcceptInvitation = () => {
    dedupe(() => {
      acceptInvitationMutation.mutate(conversation._id, {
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
            <Check className="h-5 w-5 text-green-500" />
            <DialogTitle>Đồng ý mời</DialogTitle>
          </div>
          <DialogDescription>
            {`Bạn có chắc chắn muốn đồng ý tham gia hỗ trợ cuộc trò chuyện với khách hàng "${conversation.visitor.fullName}"?`}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="h-10 px-6"
            disabled={acceptInvitationMutation.isPending}
          >
            Hủy
          </Button>
          <Button
            type="button"
            onClick={handleAcceptInvitation}
            className="h-10 px-6"
            disabled={acceptInvitationMutation.isPending}
          >
            {acceptInvitationMutation.isPending ? "Đang xử lý..." : "Đồng ý"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
