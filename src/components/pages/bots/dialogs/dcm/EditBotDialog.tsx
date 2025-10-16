"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { BotForm } from "../../form/BotForm";
import { useUpdateBot } from "@/lib/queries/bot";
import { IUpdateBotRequest } from "@/lib/types/bot";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IBot } from "@/lib/types/bot";

interface EditBotDialogProps {
  bot: IBot;
}

export const EditBotDialog = ({ bot }: EditBotDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const updateBotMutation = useUpdateBot();
  const dedupe = useDedupe();

  const handleUpdateBot = (data: IUpdateBotRequest) => {
    dedupe(() => {
      updateBotMutation.mutate(
        { id: bot._id, data },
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
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa bot</DialogTitle>
        </DialogHeader>
        <BotForm
          initialBot={bot}
          onSubmit={handleUpdateBot}
          onCancel={close}
          isLoading={updateBotMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
