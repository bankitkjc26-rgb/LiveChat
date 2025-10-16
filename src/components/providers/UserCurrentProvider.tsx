import { EPermission } from "@/lib/types/permission";
import { IUser } from "@/lib/types/user";
import { createContext, useContext, useMemo } from "react";

type UserCurrentContextType = {
  user: IUser;
  permissionCodes: EPermission[];
};

const UserCurrentContext = createContext<UserCurrentContextType | null>(null);

type Props = {
  user: IUser;
  children: React.ReactNode;
};

export const UserCurrentProvider = ({ user, children }: Props) => {
  const permissionCodes = useMemo<EPermission[]>(() => {
    let codes: EPermission[] = [];

    const role = user.role;
    if (!role) return codes;
    codes = role.permissions.map((per) => per.permissionCode as any);

    return codes;
  }, [user]);

  return (
    <UserCurrentContext.Provider
      value={{
        user,
        permissionCodes,
      }}
    >
      {children}
    </UserCurrentContext.Provider>
  );
};

export const useUserCurrent = () => {
  const context = useContext(UserCurrentContext);
  if (!context) {
    throw new Error("useUserCurrent must be used within a UserCurrentProvider");
  }
  return context;
};
