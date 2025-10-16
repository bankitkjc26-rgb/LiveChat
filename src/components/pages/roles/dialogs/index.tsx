"use client";

import { createContext, useContext, useState } from "react";
import { CreateRoleDialog } from "./dcm/CreateRoleDialog";
import { EditRoleDialog } from "./dcm/EditRoleDialog";
import { DeleteRoleDialog } from "./dcm/DeleteRoleDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IRole } from "@/lib/types/role";

type CreateRoleDialogPayload = {
  name: "create-role";
  props: undefined;
};

type UpdateRoleDialogPayload = {
  name: "update-role";
  props: {
    role: IRole;
  };
};

type DeleteRoleDialogPayload = {
  name: "delete-role";
  props: {
    role: IRole;
  };
};

type DialogPayload = CreateRoleDialogPayload | UpdateRoleDialogPayload | DeleteRoleDialogPayload;

type DialogContextType = {
  activePayload: DialogPayload | null;
  isOpen: boolean;
};

const DialogContext = createContext<DialogContextType | null>(null);

type DialogControlContextType = {
  open: (payload: DialogPayload) => void;
  close: () => void;
};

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
  if (!context) {
    throw new Error("useDialog must be used within a DialogProvider");
  }
  return context;
};

export const useDialogControl = () => {
  const context = useContext(DialogControlContext);
  if (!context) {
    throw new Error("useDialogControl must be used within a DialogProvider");
  }
  return context;
};

export const Inner = () => {
  const { activePayload } = useDialog();
  if (!activePayload) return null;
  const { name, props } = activePayload;

  const renderDialog = () => {
    switch (name) {
      case "create-role":
        return <CreateRoleDialog />;
      case "update-role":
        return <EditRoleDialog {...props} />;
      case "delete-role":
        return <DeleteRoleDialog {...props} />;

      default:
        return null;
    }
  };

  return <>{renderDialog()}</>;
};

export const ButtonCreateRole = () => {
  const { open } = useDialogControl();

  return (
    <Button
      className="cursor-pointer"
      onClick={() =>
        open({
          name: "create-role",
          props: undefined,
        })
      }
    >
      <Plus className="mr-2 h-4 w-4" />
      Thêm vai trò
    </Button>
  );
};

// Helper function để mở delete dialog
export const useOpenDeleteRoleDialog = () => {
  const { open } = useDialogControl();

  return (role: IRole) => {
    open({
      name: "delete-role",
      props: { role },
    });
  };
};
