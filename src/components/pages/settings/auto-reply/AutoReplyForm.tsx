"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichTextEditor } from "@/components/shared/RichTextEditor";
import { IAutoReplySetting } from "@/lib/types/auto-reply-setting";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, Clock, UserCheck } from "lucide-react";

interface AutoReplyFormProps {
  initialData: IAutoReplySetting;
  onUpdate: (updates: Partial<IAutoReplySetting>) => void;
}

export const AutoReplyForm = ({ initialData, onUpdate }: AutoReplyFormProps) => {
  const handleNestedFieldChange = (parentField: string, childField: string, value: any) => {
    const parentData = initialData[parentField as keyof IAutoReplySetting] as any;
    onUpdate({
      [parentField]: {
        ...parentData,
        [childField]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-green-600" />
            Tin nhắn chào mừng
          </CardTitle>
          <CardDescription>Tin nhắn tự động được gửi khi khách hàng bắt đầu cuộc trò chuyện</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label className="text-base">Kích hoạt tin nhắn chào mừng</Label>
              <p className="text-muted-foreground text-sm">Bật/tắt tính năng gửi tin nhắn chào mừng tự động</p>
            </div>
            <Switch
              checked={initialData.welcomeMessage.isEnabled}
              onCheckedChange={(checked) => handleNestedFieldChange("welcomeMessage", "isEnabled", checked)}
            />
          </div>

          {initialData.welcomeMessage.isEnabled && (
            <div className="space-y-2">
              <Label>Nội dung tin nhắn</Label>
              <p className="text-muted-foreground text-sm">
                Tin nhắn sẽ được gửi tự động khi khách hàng bắt đầu cuộc trò chuyện. Sử dụng các nút formatting để làm
                nổi bật nội dung.
              </p>
              <RichTextEditor
                placeholder="Nhập nội dung tin nhắn chào mừng..."
                value={initialData.welcomeMessage.content}
                onChange={(value) => handleNestedFieldChange("welcomeMessage", "content", value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Separator />

      {/* Away Message */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-orange-600" />
            Tin nhắn ngoài giờ
          </CardTitle>
          <CardDescription>Tin nhắn tự động được gửi khi không có agent trực tuyến</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label className="text-base">Kích hoạt tin nhắn ngoài giờ</Label>
              <p className="text-muted-foreground text-sm">
                Bật/tắt tính năng gửi tin nhắn khi không có agent trực tuyến
              </p>
            </div>
            <Switch
              checked={initialData.awayMessage.isEnabled}
              onCheckedChange={(checked) => handleNestedFieldChange("awayMessage", "isEnabled", checked)}
            />
          </div>

          {initialData.awayMessage.isEnabled && (
            <div className="space-y-2">
              <Label>Nội dung tin nhắn</Label>
              <p className="text-muted-foreground text-sm">
                Tin nhắn sẽ được gửi khi không có agent nào trực tuyến. Sử dụng các nút formatting để làm nổi bật nội
                dung.
              </p>
              <RichTextEditor
                placeholder="Nhập nội dung tin nhắn ngoài giờ..."
                value={initialData.awayMessage.content}
                onChange={(value) => handleNestedFieldChange("awayMessage", "content", value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Separator />

      {/* Hold Message */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            Tin nhắn chờ đợi
          </CardTitle>
          <CardDescription>Tin nhắn tự động được gửi khi khách hàng phải chờ đợi</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label className="text-base">Kích hoạt tin nhắn chờ đợi</Label>
              <p className="text-muted-foreground text-sm">
                Bật/tắt tính năng gửi tin nhắn khi khách hàng phải chờ đợi
              </p>
            </div>
            <Switch
              checked={initialData.holdMessage.isEnabled}
              onCheckedChange={(checked) => handleNestedFieldChange("holdMessage", "isEnabled", checked)}
            />
          </div>

          {initialData.holdMessage.isEnabled && (
            <>
              <div className="space-y-2">
                <Label>Nội dung tin nhắn</Label>
                <p className="text-muted-foreground text-sm">
                  Tin nhắn sẽ được gửi khi khách hàng phải chờ đợi quá lâu. Sử dụng các nút formatting để làm nổi bật
                  nội dung.
                </p>
                <RichTextEditor
                  placeholder="Nhập nội dung tin nhắn chờ đợi..."
                  value={initialData.holdMessage.content}
                  onChange={(value) => handleNestedFieldChange("holdMessage", "content", value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Thời gian chờ (giây)</Label>
                <Input
                  type="number"
                  min="1"
                  max="3600"
                  placeholder="30"
                  className="text-3xl"
                  value={initialData.holdMessage.holdTimeSeconds}
                  onChange={(e) =>
                    handleNestedFieldChange("holdMessage", "holdTimeSeconds", parseInt(e.target.value) || 30)
                  }
                />
                <p className="text-muted-foreground text-sm">
                  Thời gian chờ (tính bằng giây) trước khi gửi tin nhắn chờ đợi (1-3600 giây)
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
