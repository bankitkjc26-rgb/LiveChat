"use client";

import { createContext, useContext, useState } from "react";
import { CreateDomainDialog } from "./dcm/CreateDomainDialog";
import { EditDomainDialog } from "./dcm/EditDomainDialog";
import { DeleteDomainDialog } from "./dcm/DeleteDomainDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IDomain } from "@/lib/types/domain";

type CreateDomainDialogPayload = { name: "create-domain"; props: undefined };
type UpdateDomainDialogPayload = { name: "update-domain"; props: { domain: IDomain } };
type DeleteDomainDialogPayload = { name: "delete-domain"; props: { domain: IDomain } };

type DialogPayload = CreateDomainDialogPayload | UpdateDomainDialogPayload | DeleteDomainDialogPayload;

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
    case "create-domain":
      return <CreateDomainDialog />;
    case "update-domain":
      return <EditDomainDialog {...props} />;
    case "delete-domain":
      return <DeleteDomainDialog {...props} />;
    default:
      return null;
  }
};

export const ButtonCreateDomain = () => {
  const { open } = useDialogControl();
  return (
    <Button onClick={() => open({ name: "create-domain", props: undefined })}>
      <Plus className="mr-2 h-4 w-4" />
      Thêm domain
    </Button>
  );
};
