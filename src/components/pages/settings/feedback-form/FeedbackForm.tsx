"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { IFeedbackForm } from "@/lib/types/feedback-form";
import { FormSelector } from "@/components/shared/FormSelector";

interface FeedbackFormProps {
  initialData: IFeedbackForm;
  onUpdate: (updates: Partial<IFeedbackForm>) => void;
}

export const FeedbackForm = ({ initialData, onUpdate }: FeedbackFormProps) => {
  console.log(initialData);
  const router = useRouter();

  const handleFormIdChange = (formId: string) => {
    onUpdate({ formId });
  };

  const handleMessageChange = (message: string) => {
    onUpdate({ message });
  };

  const handleIsActiveChange = (isActive: boolean) => {
    onUpdate({ isActive });
  };

  const handleConfigureForm = () => {
    if (initialData.formId) {
      router.push(`/dashboard/forms/${initialData.formId}/form-fields`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Configuration Card */}
      <Card>
        <CardHeader>
          <CardTitle>Trạng thái hoạt động</CardTitle>
          <CardDescription>Bật/tắt tính năng gửi tin nhắn mời đánh giá tự động</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label className="text-sm font-medium text-gray-700">Kích hoạt đánh giá tự động</Label>
              <div className="text-sm text-gray-500">
                Tự động gửi tin nhắn mời đánh giá khi cuộc trò chuyện kết thúc
              </div>
            </div>
            <Switch checked={initialData.isActive} onCheckedChange={handleIsActiveChange} />
          </div>
        </CardContent>
      </Card>

      {/* Message Configuration Card */}
      <Card>
        <CardHeader>
          <CardTitle>Tin nhắn mời đánh giá</CardTitle>
          <CardDescription>Tin nhắn sẽ được gửi đến khách hàng để mời họ tham gia đánh giá</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="feedback-message" className="text-sm font-medium text-gray-700">
              Nội dung tin nhắn <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="feedback-message"
              placeholder="Nhập tin nhắn mời đánh giá..."
              value={initialData.message}
              onChange={(e) => handleMessageChange(e.target.value)}
              className="min-h-[100px] resize-none"
            />
            <div className="text-xs text-gray-500">Tin nhắn này sẽ được gửi tự động khi cuộc trò chuyện kết thúc</div>
          </div>
        </CardContent>
      </Card>

      {/* Form Selection Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>Chọn biểu mẫu đánh giá</span>
            {initialData.formId && (
              <Button variant="outline" size="sm" onClick={handleConfigureForm} className="h-8 px-3">
                <Settings className="mr-1 h-4 w-4" />
                Cài đặt form
              </Button>
            )}
          </CardTitle>
          <CardDescription>
            Chọn biểu mẫu để thu thập phản hồi từ khách hàng sau khi kết thúc cuộc trò chuyện
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="form-selector" className="text-sm font-medium text-gray-700">
              Biểu mẫu đánh giá <span className="text-red-500">*</span>
            </Label>
            <FormSelector
              value={initialData.formId || ""}
              onChange={handleFormIdChange}
              placeholder="Hãy chọn biểu mẫu"
              className="h-10"
            />
          </div>

          {initialData.form && (
            <div className="rounded-lg border bg-gray-50 p-4">
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-700">Biểu mẫu đã chọn:</div>
                <div className="text-sm text-gray-900">{initialData.form.name}</div>
                {initialData.form.description && (
                  <div className="text-xs text-gray-500">{initialData.form.description}</div>
                )}
                <div className="text-xs text-gray-500">
                  Trạng thái: {initialData.form.isActive ? "Hoạt động" : "Tạm dừng"}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
