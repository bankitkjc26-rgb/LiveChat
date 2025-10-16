import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import * as Dialog from "@/components/pages/forms/dialogs";
import { FormsTable } from "@/components/pages/forms/table/FormsTable";

export default function FormsPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Quản lý Biểu mẫu" description="Quản lý thông tin biểu mẫu trong hệ thống" />
          <Dialog.ButtonCreateForm />
        </div>
        <FormsTable />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
