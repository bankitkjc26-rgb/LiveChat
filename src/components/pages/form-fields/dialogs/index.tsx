"use client";

import { createContext, useContext, useState } from "react";
import { CreateFormFieldDialog } from "./dcm/CreateFormFieldDialog";
import { EditFormFieldDialog } from "./dcm/EditFormFieldDialog";
import { DeleteFormFieldDialog } from "./dcm/DeleteFormFieldDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IFormField } from "@/lib/types/form-field";

type CreateFormFieldDialogPayload = { name: "create-form-field"; props: { formId: string } };
type UpdateFormFieldDialogPayload = { name: "update-form-field"; props: { field: IFormField } };
type DeleteFormFieldDialogPayload = { name: "delete-form-field"; props: { field: IFormField } };

type DialogPayload = CreateFormFieldDialogPayload | UpdateFormFieldDialogPayload | DeleteFormFieldDialogPayload;

type DialogContextType = {
  activePayload: DialogPayload | null;
  isOpen: boolean;
};

type DialogControlContextType = {
  open: (payload: DialogPayload) => void;
  close: () => void;
};

const DialogContext = createContext<DialogContextType | null>(null);
const DialogControlContext = createContext<DialogControlContextType | null>(null);

export const Outer = ({ children }: { children: React.ReactNode }) => {
  const [activePayload, setActivePayload] = useState<DialogPayload | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = (payload: DialogPayload) => {
    setActivePayload(payload);
    setIsOpen(true);
  };

  const close = () => {
    setActivePayload(null);
    setIsOpen(false);
  };

  return (
    <DialogContext.Provider value={{ activePayload, isOpen }}>
      <DialogControlContext.Provider value={{ open, close }}>{children}</DialogControlContext.Provider>
    </DialogContext.Provider>
  );
};

export const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) throw new Error("useDialog must be used within a DialogProvider");
  return context;
};

export const useDialogControl = () => {
  const context = useContext(DialogControlContext);
  if (!context) throw new Error("useDialogControl must be used within a DialogProvider");
  return context;
};

export const Inner = () => {
  const { activePayload } = useDialog();
  if (!activePayload) return null;

  const { name, props } = activePayload;

  switch (name) {
    case "create-form-field":
      return <CreateFormFieldDialog {...props} />;
    case "update-form-field":
      return <EditFormFieldDialog {...props} />;
    case "delete-form-field":
      return <DeleteFormFieldDialog {...props} />;
    default:
      return null;
  }
};

export const ButtonCreateFormField = ({ formId }: { formId: string }) => {
  const { open } = useDialogControl();
  return (
    <Button onClick={() => open({ name: "create-form-field", props: { formId } })}>
      <Plus className="mr-2 h-4 w-4" />
      Thêm trường biểu mẫu
    </Button>
  );
};
