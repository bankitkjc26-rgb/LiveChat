import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";

import * as Dialog from "@/components/pages/users/dialogs";
import { UsersTable } from "@/components/pages/users/table/UsersTable";

export default function UsersPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle
            title="Quản lý Người dùng"
            description="Quản lý thông tin và quyền hạn của người dùng trong hệ thống"
          />
          <Dialog.ButtonCreateUser />
        </div>
        <UsersTable />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
