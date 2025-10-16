"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/components/providers/SessionProvider";

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { accessToken } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (accessToken) {
      router.replace("/");
    }
  }, [accessToken, router]);

  if (accessToken) {
    return null;
  }

  return children;
};
