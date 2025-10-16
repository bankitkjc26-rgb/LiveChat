"use client";

import { useCallback, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar } from "@/components/shared/Avatar";
import { ChangePasswordForm } from "@/components/pages/profile/ChangePasswordForm";
import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import { User, Lock } from "lucide-react";
import { useUserCurrent } from "@/components/providers/UserCurrentProvider";
import { ProfileForm } from "@/components/pages/profile";

export default function UserPage() {
  const { user } = useUserCurrent();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Lấy tab từ query params, mặc định là "user"
  const activeTab = searchParams.get("tab") || "profile";

  // Cập nhật URL khi tab thay đổi
  const handleTabChange = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", value);
      router.push(`?${params.toString()}`);
    },
    [router, searchParams],
  );

  // Validate tab value
  useEffect(() => {
    const validTabs = ["profile", "password"];
    if (!validTabs.includes(activeTab)) {
      // Nếu tab không hợp lệ, chuyển về tab mặc định
      handleTabChange("profile");
    }
  }, [activeTab, handleTabChange]);

  return (
    <DashboardBody>
      <DashboardTitle title="Hồ sơ cá nhân" description="Quản lý thông tin cá nhân và bảo mật tài khoản" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Thông tin người dùng */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="space-y-3 text-center">
              <div className="flex justify-center">
                <Avatar fullName={user.fullName} avatarUrl={user.avatarUrl} size="xl" variant="primary" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg">{user.fullName || "Người dùng"}</CardTitle>
                <CardDescription>{user.email || "user@example.com"}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Tên đăng nhập:</span>
                  <span className="font-medium">{user.username || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vai trò:</span>
                  <span className="font-medium">{user.role?.name || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Trạng thái:</span>
                  <span className="font-medium text-green-600">Hoạt động</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form cập nhật */}
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="profile" className="flex items-center justify-center gap-2">
                <User className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">Thông tin cá nhân</span>
              </TabsTrigger>
              <TabsTrigger value="password" className="flex items-center justify-center gap-2">
                <Lock className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">Đổi mật khẩu</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-4">
              <Card>
                <CardHeader className="space-y-2">
                  <CardTitle>Cập nhật thông tin cá nhân</CardTitle>
                  <CardDescription>
                    Thay đổi thông tin cơ bản của bạn. Những thay đổi này sẽ được áp dụng ngay lập tức.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <ProfileForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="password" className="mt-4">
              <Card>
                <CardHeader className="space-y-2">
                  <CardTitle>Đổi mật khẩu</CardTitle>
                  <CardDescription>
                    Cập nhật mật khẩu của bạn để bảo mật tài khoản. Mật khẩu mới phải có ít nhất 6 ký tự.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <ChangePasswordForm />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardBody>
  );
}
