"use client";

import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/shared/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, LogOut, ChevronDown, Loader2 } from "lucide-react";
import { useLogout } from "@/lib/queries/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUserCurrent } from "@/components/providers/UserCurrentProvider";

export function DashboardHeader() {
  const { user } = useUserCurrent();
  const logoutMutation = useLogout();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const router = useRouter();

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handleConfirmLogout = () => {
    logoutMutation.mutate();
    setShowLogoutDialog(false);
  };

  const handleuserlick = () => {
    router.push("/dashboard/profile");
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-6">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        {/* Search */}
        {/* <div className="relative">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="focus:border-primary focus:ring-primary w-64 rounded-lg border border-gray-300 bg-gray-50 py-2 pr-4 pl-10 text-sm focus:ring-1 focus:outline-none"
          />
        </div> */}
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        {/* <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            3
          </span>
        </Button> */}

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex h-12 items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 focus:bg-gray-50"
            >
              <Avatar fullName={user.fullName} avatarUrl={user.avatarUrl} size="sm" variant="primary" />
              <div className="hidden text-left md:block">
                <p className="text-sm font-semibold text-gray-900">{user.fullName || "Người dùng"}</p>
                <p className="text-xs text-gray-500">{user.email || "user@example.com"}</p>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 p-2">
            <div className="flex items-center gap-3 px-2 py-3">
              <Avatar fullName={user.fullName} avatarUrl={user.avatarUrl} size="md" variant="primary" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{user.fullName || "Người dùng"}</p>
                <p className="text-xs text-gray-500">{user.email || "user@example.com"}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleuserlick}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-gray-50"
            >
              <User className="h-4 w-4 text-gray-500" />
              <span>Hồ sơ cá nhân</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogoutClick}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Đăng xuất</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Logout Confirmation Dialog */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xác nhận đăng xuất</DialogTitle>
            <DialogDescription>
              Bạn có chắc chắn muốn đăng xuất khỏi hệ thống? Tất cả dữ liệu chưa lưu sẽ bị mất.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogoutDialog(false)} disabled={logoutMutation.isPending}>
              Hủy
            </Button>
            <Button
              onClick={handleConfirmLogout}
              disabled={logoutMutation.isPending}
              className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
            >
              {logoutMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang đăng xuất...
                </>
              ) : (
                "Đăng xuất"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
