import { ESenderType } from "@/lib/types/message";
import { IUser } from "@/lib/types/user";
import { IVisitor } from "@/lib/types/visitors";
import { createContext, useContext } from "react";

type ProfileContextType =
  | {
      profile: IUser;
      senderType: ESenderType.USER;
    }
  | {
      profile: IVisitor;
      senderType: ESenderType.VISITOR;
    };

const ProfileContext = createContext<ProfileContextType | null>(null);

type Props = {
  children: React.ReactNode;
} & (
  | {
      profile: IUser;
      senderType: ESenderType.USER;
    }
  | {
      profile: IVisitor;
      senderType: ESenderType.VISITOR;
    }
);

export const ProfileProvider = ({ profile, senderType, children }: Props) => {
  if (senderType === ESenderType.USER) {
    return <ProfileContext.Provider value={{ profile, senderType }}>{children}</ProfileContext.Provider>;
  }

  return <ProfileContext.Provider value={{ profile, senderType }}>{children}</ProfileContext.Provider>;
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
};
