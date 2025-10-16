"use client";

import { useState, useEffect } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Save, Loader2, AlertCircle } from "lucide-react";
import { useGetFeedbackFormSetting, useUpdateFeedbackFormSetting } from "@/lib/queries/feedback-form-setting";
import { FeedbackForm } from "./FeedbackForm";
import { Loading } from "@/components/shared/Loading";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";
import { IFeedbackForm } from "@/lib/types/feedback-form";

export const FeedbackFormSettingsClient = () => {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [localConfig, setLocalConfig] = useState<IFeedbackForm | null>(null);

  const { data: feedbackFormSetting, isLoading, error } = useGetFeedbackFormSetting();
  const updateMutation = useUpdateFeedbackFormSetting();

  // Sync data từ API vào local state
  useEffect(() => {
    if (feedbackFormSetting) {
      setLocalConfig(feedbackFormSetting);
      setHasUnsavedChanges(false);
    }
  }, [feedbackFormSetting]);

  // Hàm cập nhật cấu hình
  const updateConfig = (updates: Partial<IFeedbackForm>) => {
    if (localConfig) {
      setLocalConfig((prev) => (prev ? { ...prev, ...updates } : null));
      setHasUnsavedChanges(true);
    }
  };

  // Hàm lưu cấu hình
  const handleSave = async () => {
    if (!localConfig) return;

    await updateMutation.mutateAsync({
      message: localConfig.message,
      isActive: localConfig.isActive,
      formId: localConfig.formId,
    });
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
        <AlertDescription>Có lỗi xảy ra khi tải cài đặt đánh giá. Vui lòng thử lại sau.</AlertDescription>
      </Alert>
    );
  }

  if (!feedbackFormSetting || !localConfig) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>Không tìm thấy cài đặt đánh giá cho license này.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cài đặt Đánh giá</h1>
          <p className="text-gray-600">Cấu hình biểu mẫu đánh giá và tin nhắn tự động gửi đến khách hàng</p>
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
      <FeedbackForm initialData={localConfig} onUpdate={updateConfig} />
    </div>
  );
};
