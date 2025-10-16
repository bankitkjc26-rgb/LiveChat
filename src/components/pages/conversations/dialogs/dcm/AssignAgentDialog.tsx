"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IConversation } from "@/lib/types/conversations";
import { IUser } from "@/lib/types/user";
import { User } from "lucide-react";
import { useForceAssignConversation } from "@/lib/queries/conversation";
import { Avatar } from "../../../../shared/Avatar";

interface AssignAgentDialogProps {
  conversation: IConversation;
  selectedAgent: IUser | null;
}

export const AssignAgentDialog = ({ conversation, selectedAgent }: AssignAgentDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const dedupe = useDedupe();
  const forceAssignMutation = useForceAssignConversation();

  const handleAssignAgent = () => {
    dedupe(() => {
      forceAssignMutation.mutate(
        {
          conversationId: conversation._id,
          agentId: selectedAgent?._id || "",
        },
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
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <User className="h-5 w-5 text-blue-500" />
            <DialogTitle>Phân bổ nhân sự</DialogTitle>
          </div>
          <DialogDescription>
            {selectedAgent ? (
              <>
                {`Bạn có chắc chắn muốn phân bổ cuộc trò chuyện với khách hàng "${conversation.visitor.fullName}" cho nhân sự "${selectedAgent.fullName}"?`}
                <div className="mt-3 flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
                  <Avatar fullName={selectedAgent.fullName} avatarUrl={selectedAgent.avatarUrl} />
                  <div>
                    <div className="font-medium text-gray-900">{selectedAgent.fullName}</div>
                    <div className="text-sm text-gray-500">{selectedAgent.email}</div>
                  </div>
                </div>
              </>
            ) : (
              `Bạn có chắc chắn muốn hủy phân bổ cuộc trò chuyện với khách hàng "${conversation.visitor.fullName}"?`
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="h-10 px-6"
            disabled={forceAssignMutation.isPending}
          >
            Hủy
          </Button>
          <Button
            type="button"
            onClick={handleAssignAgent}
            className="h-10 px-6"
            disabled={forceAssignMutation.isPending}
          >
            {forceAssignMutation.isPending ? "Đang xử lý..." : selectedAgent ? "Phân bổ" : "Hủy phân bổ"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
