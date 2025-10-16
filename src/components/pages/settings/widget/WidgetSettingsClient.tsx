"use client";

import { useState, useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Save, Loader2, AlertCircle } from "lucide-react";
import { IWidget, EMinimizedWindowType, EPositionAlignTo, EMobileWidgetMode } from "@/lib/types/widget";
import { useGetWidgetSetting, useUpdateWidgetSetting } from "@/lib/queries/widget-setting";
import { ColorSettings } from "./ColorSettings";
import { PositionSettings } from "./PositionSettings";
import { MobileSettings } from "./MobileSettings";
import { ScriptSettings } from "./ScriptSettings";
import { LogoSettings, LogoSettingsRef } from "./LogoSettings";
import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import { useUploadFiles } from "@/lib/queries/file";

export function WidgetSettingsClient() {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const logoRef = useRef<LogoSettingsRef>(null);

  // API hooks
  const { data: widgetConfig, isLoading, error } = useGetWidgetSetting();
  const updateWidgetMutation = useUpdateWidgetSetting();
  const uploadFilesMutation = useUploadFiles();

  // State để lưu cấu hình widget (local state để preview realtime)
  const [localConfig, setLocalConfig] = useState<IWidget>({
    _id: "",
    logoUrl: null,
    barTitle: null,
    themeColor: "#3B82F6",
    minimizedWindow: EMinimizedWindowType.BUBBLE,
    positionAlignTo: EPositionAlignTo.RIGHT,
    positionSideSpacing: 20,
    positionBottomSpacing: 20,
    showOnMobile: true,
    mobileWidgetMode: EMobileWidgetMode.SAME_AS_DESKTOP,
    mobileMinimizedWindow: EMinimizedWindowType.BUBBLE,
    mobilePositionAlignTo: EPositionAlignTo.RIGHT,
    mobilePositionSideSpacing: 20,
    mobilePositionBottomSpacing: 20,
  });

  // Sync data từ API vào local state
  useEffect(() => {
    if (widgetConfig) {
      setLocalConfig(widgetConfig);
      setHasUnsavedChanges(false);
    }
  }, [widgetConfig]);

  // Hàm cập nhật cấu hình
  const updateConfig = (updates: Partial<IWidget>) => {
    setLocalConfig((prev) => ({ ...prev, ...updates }));
    setHasUnsavedChanges(true);
  };

  // Hàm lưu cấu hình
  const handleSave = async () => {
    try {
      const finalConfig = { ...localConfig };

      // Upload file logo nếu có
      if (logoRef.current?.hasPendingFile) {
        const pendingFile = logoRef.current.getPendingFile();
        if (pendingFile) {
          const uploadedFiles = await uploadFilesMutation.mutateAsync([pendingFile]);
          if (uploadedFiles && uploadedFiles.length > 0) {
            finalConfig.logoUrl = uploadedFiles[0].url;
          }
        }
      }

      // Cập nhật widget settings
      updateWidgetMutation.mutate(finalConfig);
    } catch (error) {
      console.error("Lỗi khi lưu cài đặt:", error);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <DashboardBody>
        <div className="flex h-64 items-center justify-center">
          <div className="text-center">
            <Loader2 className="mx-auto mb-2 h-8 w-8 animate-spin" />
            <p>Đang tải cấu hình widget...</p>
          </div>
        </div>
      </DashboardBody>
    );
  }

  // Error state
  if (error) {
    return (
      <DashboardBody>
        <div className="flex h-64 items-center justify-center">
          <div className="text-center">
            <p className="text-red-600">Có lỗi xảy ra khi tải cấu hình widget</p>
            <Button variant="outline" className="mt-2" onClick={() => window.location.reload()}>
              Thử lại
            </Button>
          </div>
        </div>
      </DashboardBody>
    );
  }

  return (
    <DashboardBody>
      {/* Header */}
      <div className="flex items-center justify-between">
        <DashboardTitle title="Cài đặt Widget" description="Tùy chỉnh giao diện và vị trí hiển thị của widget chat" />
        <div className="flex items-center space-x-2">
          {hasUnsavedChanges && (
            <div className="mr-4 flex items-center text-sm text-amber-600">
              <AlertCircle className="mr-1 h-4 w-4" />
              Có thay đổi chưa lưu
            </div>
          )}
          <Button onClick={handleSave} disabled={updateWidgetMutation.isPending || !hasUnsavedChanges}>
            {updateWidgetMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {updateWidgetMutation.isPending ? "Đang lưu..." : "Lưu cài đặt"}
          </Button>
        </div>
      </div>

      <Separator />

      {/* Main Content */}
      <div className="space-y-6">
        <LogoSettings ref={logoRef} config={localConfig} onUpdate={updateConfig} />
        <ColorSettings config={localConfig} onUpdate={updateConfig} />
        <PositionSettings config={localConfig} onUpdate={updateConfig} />
        <MobileSettings config={localConfig} onUpdate={updateConfig} />
        <ScriptSettings />
      </div>
    </DashboardBody>
  );
}
