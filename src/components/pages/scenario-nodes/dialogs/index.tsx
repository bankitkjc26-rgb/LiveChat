"use client";

import { createContext, useContext, useState } from "react";
import { CreateScenarioNodeDialog } from "./dcm/CreateScenarioNodeDialog";
import { EditScenarioNodeDialog } from "./dcm/EditScenarioNodeDialog";
import { DeleteScenarioNodeDialog } from "./dcm/DeleteScenarioNodeDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IScenarioNode } from "@/lib/types/scenario-node";

type CreateScenarioNodeDialogPayload = { name: "create-scenario-node"; props: { scenarioId: string } };
type UpdateScenarioNodeDialogPayload = { name: "update-scenario-node"; props: { scenarioNode: IScenarioNode } };
type DeleteScenarioNodeDialogPayload = { name: "delete-scenario-node"; props: { scenarioNode: IScenarioNode } };

type DialogPayload =
  | CreateScenarioNodeDialogPayload
  | UpdateScenarioNodeDialogPayload
  | DeleteScenarioNodeDialogPayload;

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
    case "create-scenario-node":
      return <CreateScenarioNodeDialog {...props} />;
    case "update-scenario-node":
      return <EditScenarioNodeDialog {...props} />;
    case "delete-scenario-node":
      return <DeleteScenarioNodeDialog {...props} />;
    default:
      return null;
  }
};

interface ButtonCreateScenarioNodeProps {
  scenarioId: string;
}

export const ButtonCreateScenarioNode = ({ scenarioId }: ButtonCreateScenarioNodeProps) => {
  const { open } = useDialogControl();
  return (
    <Button onClick={() => open({ name: "create-scenario-node", props: { scenarioId } })}>
      <Plus className="mr-2 h-4 w-4" />
      Thêm bước kịch bản
    </Button>
  );
};
