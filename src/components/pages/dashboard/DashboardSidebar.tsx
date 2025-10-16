"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Home,
  UserCheck,
  MessageCircle,
  Users,
  Shield,
  Bot,
  Globe,
  Settings,
  Zap,
  MessageSquare,
  FileText,
  Play,
  Star,
  Archive,
  BarChart3,
  HandHeart,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SIDEBAR_STORAGE_KEY } from "@/lib/constants/config";
import { Logo } from "@/components/shared/Logo";

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const sidebarItems: SidebarItem[] = [
  {
    title: "Trang chủ",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Trò chuyện",
    href: "/dashboard/chat",
    icon: MessageCircle,
    badge: "",
  },
  {
    title: "Lưu trữ trò chuyện",
    href: "/dashboard/chat-archive",
    icon: Archive,
  },
  {
    title: "Phân bổ nhân sự",
    href: "/dashboard/conversations",
    icon: UserCheck,
    badge: "",
  },
  {
    title: "Danh sách đánh giá",
    href: "/dashboard/ratings",
    icon: BarChart3,
  },
  {
    title: "Quản lý nhân sự",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Quản lý vai trò",
    href: "/dashboard/roles",
    icon: Shield,
  },
  {
    title: "Quản lý bot",
    href: "/dashboard/bots",
    icon: Bot,
  },
  {
    title: "Cài đặt domain",
    href: "/dashboard/domains",
    icon: Globe,
  },
  {
    title: "Cài đặt widget",
    href: "/dashboard/widget-setting",
    icon: Settings,
  },
  {
    title: "Cài đặt phân công",
    href: "/dashboard/assignment-mode-setting",
    icon: Zap,
  },
  {
    title: "Cài đặt tin nhắn tự động",
    href: "/dashboard/auto-reply-setting",
    icon: MessageSquare,
  },
  {
    title: "Cài đặt trang bắt đầu",
    href: "/dashboard/welcome-setting",
    icon: HandHeart,
  },
  {
    title: "Cài đặt biểu mẫu",
    href: "/dashboard/forms",
    icon: FileText,
  },
  {
    title: "Cài đặt kịch bản",
    href: "/dashboard/scenarios",
    icon: Play,
  },
  {
    title: "Cài đặt đánh giá",
    href: "/dashboard/feedback-form",
    icon: Star,
  },
  // {
  //   title: "Cài đặt tin nhắn mẫu",
  //   href: "/dashboard/message-templates",
  //   icon: FileText,
  // },
];

export const DashboardSidebar = () => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Initialize từ localStorage sau khi hydration
  useEffect(() => {
    const savedState = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (savedState !== null) {
      setIsCollapsed(JSON.parse(savedState));
    }
    setIsHydrated(true);
  }, []);

  // Lưu state vào localStorage khi thay đổi
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(isCollapsed));
    }
  }, [isCollapsed, isHydrated]);

  // Internal toggle function
  const handleToggleInternal = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Tránh hydration mismatch bằng cách render một UI tạm thời
  if (!isHydrated) {
    return (
      <div className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
        {/* Placeholder content để tránh flashing */}
        <div className="flex h-16 items-center justify-center border-b border-gray-200 px-4">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 animate-pulse rounded bg-gray-200"></div>
            <div className="h-6 w-24 animate-pulse rounded bg-gray-200"></div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {sidebarItems.map((item) => (
            <div key={item.href} className="h-10 animate-pulse rounded bg-gray-100"></div>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-full flex-col border-r border-gray-200 bg-white transition-all duration-300",
        isCollapsed ? "w-auto" : "w-64",
      )}
    >
      {/* Logo */}
      <div
        className={cn("flex h-16 items-center justify-center border-b border-gray-200", isCollapsed ? "px-2" : "px-4")}
      >
        <Logo size={32} showText={!isCollapsed} className={isCollapsed ? "justify-center" : ""} />
      </div>

      {/* Navigation */}
      <nav className={cn("flex flex-1 flex-col gap-1 space-y-1 overflow-x-hidden overflow-y-auto p-2")}>
        {sidebarItems.map((item) => {
          // Logic xác định active state
          const pathArray = pathname.split("/");
          const hrefArray = item.href.split("/");
          const isActive = pathArray[pathArray.length - 1] === hrefArray[hrefArray.length - 1];
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "h-12 cursor-pointer transition-colors duration-200",
                  isCollapsed ? "w-12 justify-center p-0" : "w-full justify-start px-4",
                  isActive
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "hover:bg-primary/10 hover:text-primary text-gray-700",
                )}
              >
                <Icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <span className="ml-auto min-w-[20px] rounded-full bg-red-500 px-2 py-0.5 text-center text-xs text-white">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* Collapse button */}
      <div className={cn("border-t border-gray-200", isCollapsed ? "p-1" : "p-2")}>
        <Button
          variant="ghost"
          onClick={handleToggleInternal}
          className={cn(
            "hover:bg-primary/10 hover:text-primary h-12 cursor-pointer transition-colors duration-200",
            isCollapsed ? "w-12 justify-center p-0" : "w-full justify-start px-4",
          )}
        >
          <div className={cn("h-4 w-4 transition-transform duration-300", isCollapsed ? "" : "rotate-180")}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
          {!isCollapsed && <span className="ml-3">Thu gọn sidebar</span>}
        </Button>
      </div>
    </div>
  );
};
