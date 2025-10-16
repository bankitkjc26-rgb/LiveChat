"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DomainForm } from "../../form/DomainForm";
import { useCreateDomain } from "@/lib/queries/domain";
import { ICreateDomainRequest } from "@/lib/apis/domain/createDomain.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";

export const CreateDomainDialog = () => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const createDomainMutation = useCreateDomain();
  const dedupe = useDedupe();

  const handleCreateDomain = (data: ICreateDomainRequest) => {
    dedupe(() => {
      createDomainMutation.mutate(data, {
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
          <DialogTitle>Thêm domain mới</DialogTitle>
        </DialogHeader>
        <DomainForm
          onSubmit={handleCreateDomain}
          onCancel={handleClose}
          isLoading={createDomainMutation.isPending}
          isEditMode={false}
        />
      </DialogContent>
    </Dialog>
  );
};
