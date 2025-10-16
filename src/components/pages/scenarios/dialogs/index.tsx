"use client";

import { createContext, useContext, useState } from "react";
import { CreateScenarioDialog } from "./dcm/CreateScenarioDialog";
import { EditScenarioDialog } from "./dcm/EditScenarioDialog";
import { DeleteScenarioDialog } from "./dcm/DeleteScenarioDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IScenario } from "@/lib/types/scenario";

type CreateScenarioDialogPayload = { name: "create-scenario"; props: undefined };
type UpdateScenarioDialogPayload = { name: "update-scenario"; props: { scenario: IScenario } };
type DeleteScenarioDialogPayload = { name: "delete-scenario"; props: { scenario: IScenario } };

type DialogPayload = CreateScenarioDialogPayload | UpdateScenarioDialogPayload | DeleteScenarioDialogPayload;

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
    case "create-scenario":
      return <CreateScenarioDialog />;
    case "update-scenario":
      return <EditScenarioDialog {...props} />;
    case "delete-scenario":
      return <DeleteScenarioDialog {...props} />;
    default:
      return null;
  }
};

export const ButtonCreateScenario = () => {
  const { open } = useDialogControl();
  return (
    <Button onClick={() => open({ name: "create-scenario", props: undefined })}>
      <Plus className="mr-2 h-4 w-4" />
      Thêm kịch bản
    </Button>
  );
};
