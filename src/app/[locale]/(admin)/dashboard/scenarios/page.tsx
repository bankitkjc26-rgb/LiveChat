import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import * as Dialog from "@/components/pages/scenarios/dialogs";
import { ScenarioTable } from "@/components/pages/scenarios/table/ScenarioTable";

export default function ScenariosPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Cài đặt kịch bản" description="Quản lý các kịch bản tự động trong hệ thống" />
          <Dialog.ButtonCreateScenario />
        </div>
        <ScenarioTable />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
