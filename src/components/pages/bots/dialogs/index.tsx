"use client";

import { createContext, useContext, useState } from "react";
import { EditBotDialog } from "./dcm/EditBotDialog";
import { IBot } from "@/lib/types/bot";

type UpdateBotDialogPayload = { name: "update-bot"; props: { bot: IBot } };

type DialogPayload = UpdateBotDialogPayload;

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
    case "update-bot":
      return <EditBotDialog {...props} />;
    default:
      return null;
  }
};
