import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import * as Dialog from "@/components/pages/domains/dialogs";
import { DomainsTable } from "@/components/pages/domains/table/DomainsTable";

export default function DomainsPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Quản lý Domain" description="Quản lý thông tin domain trong hệ thống" />
          <Dialog.ButtonCreateDomain />
        </div>
        <DomainsTable />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
