import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";

import * as Dialog from "@/components/pages/roles/dialogs";
import { RolesTable } from "@/components/pages/roles/table/RolesTable";

export default function RolesPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Quản lý Vai trò" description="Quản lý các vai trò và quyền hạn trong hệ thống" />
          <Dialog.ButtonCreateRole />
        </div>
        <RolesTable />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
