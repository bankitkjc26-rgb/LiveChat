"use client";

import { useState, useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Save, Loader2, AlertCircle } from "lucide-react";
import { useGetWelcomeSetting, useUpdateWelcomeSetting } from "@/lib/queries/welcome-setting";
import { useUploadFiles } from "@/lib/queries/file";
import { WelcomeForm, WelcomeFormRef } from "./WelcomeForm";
import { Loading } from "@/components/shared/Loading";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { IWelcomeSetting } from "@/lib/types/welcome-setting";

export const WelcomeSettingsClient = () => {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [localConfig, setLocalConfig] = useState<IWelcomeSetting | null>(null);
  const welcomeFormRef = useRef<WelcomeFormRef>(null);

  const { data: welcomeSetting, isLoading, error } = useGetWelcomeSetting();
  const updateMutation = useUpdateWelcomeSetting();
  const uploadFilesMutation = useUploadFiles();

  // Sync data từ API vào local state
  useEffect(() => {
    if (welcomeSetting) {
      setLocalConfig(welcomeSetting);
      setHasUnsavedChanges(false);
    }
  }, [welcomeSetting]);

  // Hàm cập nhật cấu hình
  const updateConfig = (updates: Partial<IWelcomeSetting>) => {
    if (localConfig) {
      setLocalConfig((prev) => (prev ? { ...prev, ...updates } : null));
      setHasUnsavedChanges(true);
    }
  };

  // Hàm lưu cấu hình
  const handleSave = async () => {
    if (!localConfig) return;

    try {
      const finalConfig = { ...localConfig };

      // Upload file logo nếu có
      if (welcomeFormRef.current?.hasPendingFile) {
        const pendingFile = welcomeFormRef.current.getPendingFile();
        if (pendingFile) {
          const uploadedFiles = await uploadFilesMutation.mutateAsync([pendingFile]);
          if (uploadedFiles && uploadedFiles.length > 0) {
            finalConfig.logoUrl = uploadedFiles[0].url;
          }
        }
      }

      // Cập nhật welcome setting
      await updateMutation.mutateAsync({
        logoUrl: finalConfig.logoUrl,
        headerTitle: finalConfig.headerTitle,
        messageTop: finalConfig.messageTop,
        messageBottom: finalConfig.messageBottom,
      });
      setHasUnsavedChanges(false);
    } catch (error) {
      console.error("Error updating welcome setting:", error);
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
        <AlertDescription>Có lỗi xảy ra khi tải cài đặt màn hình chào mừng. Vui lòng thử lại sau.</AlertDescription>
      </Alert>
    );
  }

  if (!welcomeSetting || !localConfig) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>Không tìm thấy cài đặt màn hình chào mừng cho license này.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cài đặt Màn hình bắt đầu</h1>
          <p className="text-gray-600">Tùy chỉnh giao diện và nội dung màn hình bắt đầu cho khách hàng</p>
        </div>
        <div className="flex items-center space-x-2">
          {hasUnsavedChanges && (
            <div className="mr-4 flex items-center text-sm text-amber-600">
              <AlertCircle className="mr-1 h-4 w-4" />
              Có thay đổi chưa lưu
            </div>
          )}
          <Button
            onClick={handleSave}
            disabled={updateMutation.isPending || uploadFilesMutation.isPending || !hasUnsavedChanges}
          >
            {updateMutation.isPending || uploadFilesMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {updateMutation.isPending || uploadFilesMutation.isPending ? "Đang lưu..." : "Lưu cài đặt"}
          </Button>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Main Content */}
      <WelcomeForm ref={welcomeFormRef} initialData={localConfig} onUpdate={updateConfig} />
    </div>
  );
};
