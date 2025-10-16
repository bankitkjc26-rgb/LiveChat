"use client";
import { createContext, useContext, useState } from "react";
import { CreateUserDialog } from "./dcm/CreateUserDialog";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IUser } from "@/lib/types/user";
import { EditUserDialog } from "./dcm/EditUserDialog";
import { DeleteUserDialog } from "./dcm/DeleteUserDialog";

type CreateUserDialogPayload = {
  name: "create-user";
  props: undefined;
};

type UpdateUserDialogPayload = {
  name: "update-user";
  props: {
    user: IUser;
  };
};

type DeleteUserDialogPayload = {
  name: "delete-user";
  props: {
    user: IUser;
  };
};

type DialogPayload = CreateUserDialogPayload | UpdateUserDialogPayload | DeleteUserDialogPayload;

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
      case "create-user":
        return <CreateUserDialog />;
      case "update-user":
        return <EditUserDialog {...props} />;
      case "delete-user":
        return <DeleteUserDialog {...props} />;

      default:
        return null;
    }
  };

  return <>{renderDialog()}</>;
};

export const ButtonCreateUser = () => {
  const { open } = useDialogControl();

  return (
    <Button
      className="cursor-pointer"
      onClick={() =>
        open({
          name: "create-user",
          props: undefined,
        })
      }
    >
      <Plus className="mr-2 h-4 w-4" />
      Thêm người dùng
    </Button>
  );
};

// Helper function để mở delete dialog
export const useOpenDeleteUserDialog = () => {
  const { open } = useDialogControl();

  return (user: IUser) => {
    open({
      name: "delete-user",
      props: { user },
    });
  };
};
