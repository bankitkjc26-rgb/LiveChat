"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DomainForm } from "../../form/DomainForm";
import { useUpdateDomain } from "@/lib/queries/domain";
import { IUpdateDomainRequest } from "@/lib/apis/domain/updateDomain.api";
import { useDialog, useDialogControl } from "..";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { IDomain } from "@/lib/types/domain";

interface EditDomainDialogProps {
  domain: IDomain;
}

export const EditDomainDialog = ({ domain }: EditDomainDialogProps) => {
  const { isOpen } = useDialog();
  const { close } = useDialogControl();
  const updateDomainMutation = useUpdateDomain();
  const dedupe = useDedupe();

  const handleUpdateDomain = (data: IUpdateDomainRequest) => {
    dedupe(() => {
      updateDomainMutation.mutate(
        { id: domain._id, data },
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
          <DialogTitle>Chỉnh sửa domain</DialogTitle>
        </DialogHeader>
        <DomainForm
          initialDomain={domain}
          onSubmit={handleUpdateDomain}
          onCancel={handleClose}
          isLoading={updateDomainMutation.isPending}
          isEditMode={true}
        />
      </DialogContent>
    </Dialog>
  );
};
