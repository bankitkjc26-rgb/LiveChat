import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import * as Dialog from "@/components/pages/bots/dialogs";
import { BotTable } from "@/components/pages/bots/table/BotTable";

export default function BotsPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Quản lý bot" description="Quản lý thông tin bot trong hệ thống" />
        </div>
        <BotTable />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
