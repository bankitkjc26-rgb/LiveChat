"use client";

import { useState, useEffect } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Save, Loader2, AlertCircle } from "lucide-react";
import { useGetAssignmentModeSetting, useUpdateAssignmentModeSetting } from "@/lib/queries/assignment-mode-setting";
import { AssignmentModeForm } from "./AssignmentModeForm";
import { Loading } from "@/components/shared/Loading";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { IAssignmentModeSetting } from "@/lib/types/assignment-mode-setting";
import { toast } from "sonner";

export const AssignmentModeSettingsClient = () => {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [localConfig, setLocalConfig] = useState<IAssignmentModeSetting | null>(null);

  const { data: assignmentModeSetting, isLoading, error } = useGetAssignmentModeSetting();
  const updateMutation = useUpdateAssignmentModeSetting();

  // Sync data từ API vào local state
  useEffect(() => {
    if (assignmentModeSetting) {
      setLocalConfig(assignmentModeSetting);
      setHasUnsavedChanges(false);
    }
  }, [assignmentModeSetting]);

  // Hàm cập nhật cấu hình
  const updateConfig = (updates: Partial<IAssignmentModeSetting>) => {
    if (localConfig) {
      setLocalConfig((prev) => (prev ? { ...prev, ...updates } : null));
      setHasUnsavedChanges(true);
    }
  };

  // Hàm lưu cấu hình
  const handleSave = async () => {
    if (!localConfig) return;

    try {
      await updateMutation.mutateAsync(localConfig);
      toast.success("Cập nhật cài đặt phân công thành công!");
      setHasUnsavedChanges(false);
    } catch (error) {
      toast.error("Có lỗi xảy ra khi cập nhật cài đặt");
      console.error("Error updating assignment mode:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>Có lỗi xảy ra khi tải cài đặt phân công. Vui lòng thử lại sau.</AlertDescription>
      </Alert>
    );
  }

  if (!assignmentModeSetting || !localConfig) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>Không tìm thấy cài đặt phân công cho license này.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cài đặt phân công</h1>
          <p className="text-gray-600">Cấu hình cách thức phân công cuộc trò chuyện cho các agent trong hệ thống</p>
        </div>
        <div className="flex items-center space-x-2">
          {hasUnsavedChanges && (
            <div className="mr-4 flex items-center text-sm text-amber-600">
              <AlertCircle className="mr-1 h-4 w-4" />
              Có thay đổi chưa lưu
            </div>
          )}
          <Button onClick={handleSave} disabled={updateMutation.isPending || !hasUnsavedChanges}>
            {updateMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {updateMutation.isPending ? "Đang lưu..." : "Lưu cài đặt"}
          </Button>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Main Content */}
      <AssignmentModeForm initialData={localConfig} onUpdate={updateConfig} />
    </div>
  );
};
