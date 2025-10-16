import { DashboardGuard } from "@/components/guards/DashboardGuard";

import { DashboardHeader } from "@/components/pages/dashboard/DashboardHeader";
import { DashboardSidebar } from "@/components/pages/dashboard/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardGuard>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <DashboardHeader />

          {/* Page content */}
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </DashboardGuard>
  );
}
