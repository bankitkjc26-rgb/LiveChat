import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import * as Dialog from "@/components/pages/scenario-nodes/dialogs";
import { ScenarioNodesTable } from "@/components/pages/scenario-nodes/table/ScenarioNodesTable";
import { ScenarioTitle } from "@/components/pages/scenario-nodes/ScenarioTitle";

interface ScenarioNodesPageProps {
  params: Promise<{
    "scenario-id": string;
  }>;
}

export default async function ScenarioNodesPage({ params }: ScenarioNodesPageProps) {
  const p = await params;
  const scenarioId = p["scenario-id"];

  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Cài đặt các bước của kịch bản" description="Quản lý các bước trong kịch bản tự động" />
          <Dialog.ButtonCreateScenarioNode scenarioId={scenarioId} />
        </div>
        <ScenarioTitle scenarioId={scenarioId} />
        <ScenarioNodesTable scenarioId={scenarioId} />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
