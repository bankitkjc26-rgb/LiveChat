"use client";

import { useGetUserProfile } from "@/lib/queries/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ProfileProvider } from "@/components/providers/ProfileProvider";
import { ESenderType } from "@/lib/types/message";
import { useSession, useSessionControl } from "@/components/providers/SessionProvider";
import { SocketProvider } from "@/components/providers/SocketProvider";
import { Loading } from "@/components/shared/Loading";
import { UserCurrentProvider } from "../providers/UserCurrentProvider";

export const DashboardGuard = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { accessToken } = useSession();
  const { removeAccessToken } = useSessionControl();
  const { data: userProfile, isLoading } = useGetUserProfile(accessToken);

  useEffect(() => {
    if (!accessToken) {
      router.push("/login");
    }
  }, [accessToken, router]);

  useEffect(() => {
    if (isLoading || !accessToken) return;
    if (!userProfile) {
      removeAccessToken();
      router.push("/login");
    }
  }, [userProfile, isLoading, router, removeAccessToken, accessToken]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (!userProfile) {
    return null;
  }

  return (
    <SocketProvider>
      <UserCurrentProvider user={userProfile}>
        <ProfileProvider profile={userProfile} senderType={ESenderType.USER}>
          {children}
        </ProfileProvider>
      </UserCurrentProvider>
    </SocketProvider>
  );
};
