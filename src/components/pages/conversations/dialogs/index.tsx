"use client";

import { createContext, useContext, useState } from "react";
import { AcceptSupportDialog } from "./dcm/AcceptSupportDialog";
import { AcceptInvitationDialog } from "./dcm/AcceptInvitationDialog";
import { RejectInvitationDialog } from "./dcm/RejectInvitationDialog";
import { AssignAgentDialog } from "./dcm/AssignAgentDialog";
import { IConversation } from "@/lib/types/conversations";
import { IUser } from "@/lib/types/user";

type AcceptSupportDialogPayload = {
  name: "accept-support";
  props: {
    conversation: IConversation;
  };
};

type AcceptInvitationDialogPayload = {
  name: "accept-invitation";
  props: {
    conversation: IConversation;
  };
};

type RejectInvitationDialogPayload = {
  name: "reject-invitation";
  props: {
    conversation: IConversation;
  };
};

type AssignAgentDialogPayload = {
  name: "assign-agent";
  props: {
    conversation: IConversation;
    selectedAgent: IUser | null;
  };
};

type DialogPayload =
  | AcceptSupportDialogPayload
  | AcceptInvitationDialogPayload
  | RejectInvitationDialogPayload
  | AssignAgentDialogPayload;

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
      case "accept-support":
        return <AcceptSupportDialog {...props} />;
      case "accept-invitation":
        return <AcceptInvitationDialog {...props} />;
      case "reject-invitation":
        return <RejectInvitationDialog {...props} />;
      case "assign-agent":
        return <AssignAgentDialog {...props} />;

      default:
        return null;
    }
  };

  return <>{renderDialog()}</>;
};
