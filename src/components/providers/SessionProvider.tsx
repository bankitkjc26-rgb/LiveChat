"use client";

import { ACCESS_TOKEN_KEY, VISITOR_TOKEN_KEY } from "@/lib/constants/config";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type SessionContextType = {
  accessToken: string | null;
};

const SessionContext = createContext<SessionContextType | null>(null);

type SessionControlContextType = {
  setAccessToken: (accessToken: string) => void;
  removeAccessToken: () => void;
};

const SessionControlContext = createContext<SessionControlContextType | null>(null);

type Props = {
  children: React.ReactNode;
  side: "dashboard" | "widget";
};

export const SessionProvider = ({ children, side }: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const key = useMemo(() => {
    return side === "dashboard" ? ACCESS_TOKEN_KEY : VISITOR_TOKEN_KEY;
  }, [side]);

  useEffect(() => {
    const accessToken = localStorage.getItem(key);
    if (accessToken) {
      setAccessToken(accessToken);
    }
    setIsLoading(false);
  }, [key]);

  const handleSetAccessToken = useCallback(
    (accessToken: string) => {
      localStorage.setItem(key, accessToken);
      setAccessToken(accessToken);
    },
    [key],
  );

  const handleRemoveAccessToken = useCallback(() => {
    localStorage.removeItem(key);
    setAccessToken(null);
  }, [key]);

  if (isLoading) {
    return null;
  }

  return (
    <SessionContext.Provider value={{ accessToken }}>
      <SessionControlContext.Provider
        value={{ setAccessToken: handleSetAccessToken, removeAccessToken: handleRemoveAccessToken }}
      >
        {children}
      </SessionControlContext.Provider>
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};

export const useSessionControl = () => {
  const context = useContext(SessionControlContext);
  if (!context) {
    throw new Error("useSessionControl must be used within a SessionProvider");
  }
  return context;
};
