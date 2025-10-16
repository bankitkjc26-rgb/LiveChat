"use client";

import { createContext, useContext, useState } from "react";
import { CreateFormDialog } from "./dcm/CreateFormDialog";
import { EditFormDialog } from "./dcm/EditFormDialog";
import { DeleteFormDialog } from "./dcm/DeleteFormDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IForm } from "@/lib/types/form";

type CreateFormDialogPayload = { name: "create-form"; props: undefined };
type UpdateFormDialogPayload = { name: "update-form"; props: { form: IForm } };
type DeleteFormDialogPayload = { name: "delete-form"; props: { form: IForm } };

type DialogPayload = CreateFormDialogPayload | UpdateFormDialogPayload | DeleteFormDialogPayload;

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
    case "create-form":
      return <CreateFormDialog />;
    case "update-form":
      return <EditFormDialog {...props} />;
    case "delete-form":
      return <DeleteFormDialog {...props} />;
    default:
      return null;
  }
};

export const ButtonCreateForm = () => {
  const { open } = useDialogControl();
  return (
    <Button onClick={() => open({ name: "create-form", props: undefined })}>
      <Plus className="mr-2 h-4 w-4" />
      Thêm biểu mẫu
    </Button>
  );
};
