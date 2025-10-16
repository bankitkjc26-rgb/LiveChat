"use client";

import { useState, useEffect } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Save, Loader2, AlertCircle } from "lucide-react";
import { useGetAutoReplySetting, useUpdateAutoReplySetting } from "@/lib/queries/auto-reply-setting";
import { AutoReplyForm } from "./AutoReplyForm";
import { Loading } from "@/components/shared/Loading";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { IAutoReplySetting } from "@/lib/types/auto-reply-setting";
import { toast } from "sonner";

export const AutoReplySettingsClient = () => {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [localConfig, setLocalConfig] = useState<IAutoReplySetting | null>(null);

  const { data: autoReplySetting, isLoading, error } = useGetAutoReplySetting();
  const updateMutation = useUpdateAutoReplySetting();

  // Sync data từ API vào local state
  useEffect(() => {
    if (autoReplySetting) {
      setLocalConfig(autoReplySetting);
      setHasUnsavedChanges(false);
    }
  }, [autoReplySetting]);

  // Hàm cập nhật cấu hình
  const updateConfig = (updates: Partial<IAutoReplySetting>) => {
    if (localConfig) {
      setLocalConfig((prev) => (prev ? { ...prev, ...updates } : null));
      setHasUnsavedChanges(true);
    }
  };

  // Hàm lưu cấu hình
  const handleSave = async () => {
    if (!localConfig) return;

    try {
      await updateMutation.mutateAsync({
        welcomeMessage: localConfig.welcomeMessage,
        awayMessage: localConfig.awayMessage,
        holdMessage: localConfig.holdMessage,
      });
      toast.success("Cập nhật cài đặt auto reply thành công!");
      setHasUnsavedChanges(false);
    } catch (error) {
      toast.error("Có lỗi xảy ra khi cập nhật cài đặt");
      console.error("Error updating auto reply setting:", error);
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
        <AlertDescription>Có lỗi xảy ra khi tải cài đặt auto reply. Vui lòng thử lại sau.</AlertDescription>
      </Alert>
    );
  }

  if (!autoReplySetting || !localConfig) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>Không tìm thấy cài đặt auto reply cho license này.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cài đặt Auto Reply</h1>
          <p className="text-gray-600">Cấu hình tin nhắn tự động cho các tình huống khác nhau trong hệ thống</p>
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
      <AutoReplyForm initialData={localConfig} onUpdate={updateConfig} />
    </div>
  );
};
