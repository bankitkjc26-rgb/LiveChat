"use client";

import { useGetScenarioById } from "@/lib/queries/scenario";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface ScenarioTitleProps {
  scenarioId: string;
}

export const ScenarioTitle = ({ scenarioId }: ScenarioTitleProps) => {
  const router = useRouter();

  // Lấy thông tin scenario theo ID
  const { data: currentScenario, isLoading } = useGetScenarioById(scenarioId);

  const handleBackToScenarios = () => {
    router.push("/dashboard/scenarios");
  };

  if (isLoading) {
    return (
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={handleBackToScenarios} className="h-8 w-8 p-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="text-sm text-gray-500">Đang tải thông tin kịch bản...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentScenario) {
    return (
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={handleBackToScenarios} className="h-8 w-8 p-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="text-sm text-red-500">Không tìm thấy kịch bản</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackToScenarios}
            className="h-8 w-8 p-0"
            title="Quay lại danh sách kịch bản"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-semibold text-gray-900">{currentScenario.name}</h2>
              <Badge variant={currentScenario.isActive ? "default" : "secondary"}>
                {currentScenario.isActive ? "Hoạt động" : "Không hoạt động"}
              </Badge>
            </div>
            <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
              <span>Mã: {currentScenario.code}</span>
              {currentScenario.description && <span>• {currentScenario.description}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {currentScenario.tags && currentScenario.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {currentScenario.tags.slice(0, 3).map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {currentScenario.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{currentScenario.tags.length - 3}
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
