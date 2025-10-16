import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";

export default function HomePage() {
  return (
    <DashboardBody>
      <DashboardTitle
        title="Tổng quan"
        description="Chào mừng bạn quay trở lại! Đây là tổng quan về hoạt động hôm nay."
      />
    </DashboardBody>
  );
}
