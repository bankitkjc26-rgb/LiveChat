"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IConversation } from "@/lib/types/conversations";
import { UserCheck } from "lucide-react";
import { useAcceptSupport } from "@/lib/queries/conversation";

interface AcceptSupportDialogProps {
  conversation: IConversation;
}

export const AcceptSupportDialog = ({ conversation }: AcceptSupportDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const dedupe = useDedupe();
  const acceptSupportMutation = useAcceptSupport();

  const handleAcceptSupport = () => {
    dedupe(() => {
      acceptSupportMutation.mutate(conversation._id, {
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
            <UserCheck className="h-5 w-5 text-blue-500" />
            <DialogTitle>Nhận hỗ trợ</DialogTitle>
          </div>
          <DialogDescription>
            {`Bạn có chắc chắn muốn nhận hỗ trợ cuộc trò chuyện với khách hàng "${conversation.visitor.fullName}"?`}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="h-10 px-6"
            disabled={acceptSupportMutation.isPending}
          >
            Hủy
          </Button>
          <Button
            type="button"
            onClick={handleAcceptSupport}
            className="h-10 px-6"
            disabled={acceptSupportMutation.isPending}
          >
            {acceptSupportMutation.isPending ? "Đang xử lý..." : "Nhận hỗ trợ"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
