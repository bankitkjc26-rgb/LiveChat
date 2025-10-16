"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Smartphone, AlignLeft, AlignRight, MessageCircle } from "lucide-react";
import { IWidget, EMinimizedWindowType, EPositionAlignTo, EMobileWidgetMode } from "@/lib/types/widget";

interface MobileSettingsProps {
  config: IWidget;
  onUpdate: (updates: Partial<IWidget>) => void;
}

export function MobileSettings({ config, onUpdate }: MobileSettingsProps) {
  const handleShowOnMobileChange = (checked: boolean) => {
    onUpdate({ showOnMobile: checked });
  };

  const handleMobileWidgetModeChange = (value: string) => {
    onUpdate({ mobileWidgetMode: value as EMobileWidgetMode });
  };

  const handleMobileMinimizedWindowChange = (value: string) => {
    onUpdate({ mobileMinimizedWindow: value as EMinimizedWindowType });
  };

  const handleMobilePositionAlignChange = (value: string) => {
    onUpdate({ mobilePositionAlignTo: value as EPositionAlignTo });
  };

  const handleMobileSideSpacingChange = (value: number[]) => {
    onUpdate({ mobilePositionSideSpacing: value[0] });
  };

  const handleMobileBottomSpacingChange = (value: number[]) => {
    onUpdate({ mobilePositionBottomSpacing: value[0] });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smartphone className="h-5 w-5" />
          Cấu hình Mobile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Hiển thị trên mobile */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="show-mobile">Hiển thị widget trên mobile</Label>
              <p className="text-sm text-gray-600">Bật/tắt hiển thị widget trên thiết bị di động</p>
            </div>
            <Switch id="show-mobile" checked={config.showOnMobile} onCheckedChange={handleShowOnMobileChange} />
          </div>
        </div>

        {config.showOnMobile && (
          <>
            {/* Chế độ widget mobile */}
            <div className="space-y-3">
              <Label>Chế độ widget mobile</Label>
              <Select value={config.mobileWidgetMode} onValueChange={handleMobileWidgetModeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn chế độ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={EMobileWidgetMode.SAME_AS_DESKTOP}>Giống như desktop</SelectItem>
                  <SelectItem value={EMobileWidgetMode.CUSTOM_FOR_MOBILE}>Tùy chỉnh riêng cho mobile</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {config.mobileWidgetMode === EMobileWidgetMode.CUSTOM_FOR_MOBILE && (
              <>
                {/* Kiểu hiển thị widget mobile */}
                <div className="space-y-3">
                  <Label>Kiểu hiển thị widget mobile</Label>
                  <Select value={config.mobileMinimizedWindow} onValueChange={handleMobileMinimizedWindowChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn kiểu hiển thị" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={EMinimizedWindowType.BUBBLE}>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4" />
                          <span>Bubble (Tròn)</span>
                        </div>
                      </SelectItem>
                      <SelectItem value={EMinimizedWindowType.BAR}>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="h-4 w-4" />
                          <span>Bar (Thanh ngang)</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Vị trí căn chỉnh mobile */}
                <div className="space-y-3">
                  <Label>Vị trí căn chỉnh mobile</Label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleMobilePositionAlignChange(EPositionAlignTo.LEFT)}
                      className={`flex-1 rounded-lg border p-3 transition-all ${
                        config.mobilePositionAlignTo === EPositionAlignTo.LEFT
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <AlignLeft className="h-4 w-4" />
                        <span>Bên trái</span>
                      </div>
                    </button>
                    <button
                      onClick={() => handleMobilePositionAlignChange(EPositionAlignTo.RIGHT)}
                      className={`flex-1 rounded-lg border p-3 transition-all ${
                        config.mobilePositionAlignTo === EPositionAlignTo.RIGHT
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <AlignRight className="h-4 w-4" />
                        <span>Bên phải</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Khoảng cách từ cạnh mobile */}
                <div className="space-y-3">
                  <Label>Khoảng cách từ cạnh: {config.mobilePositionSideSpacing}px</Label>
                  <Slider
                    value={[config.mobilePositionSideSpacing]}
                    onValueChange={handleMobileSideSpacingChange}
                    max={50}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>0px</span>
                    <span>50px</span>
                  </div>
                </div>

                {/* Khoảng cách từ dưới mobile */}
                <div className="space-y-3">
                  <Label>Khoảng cách từ dưới: {config.mobilePositionBottomSpacing}px</Label>
                  <Slider
                    value={[config.mobilePositionBottomSpacing]}
                    onValueChange={handleMobileBottomSpacingChange}
                    max={50}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>0px</span>
                    <span>50px</span>
                  </div>
                </div>

                {/* Preview vị trí mobile */}
                <div className="space-y-3">
                  <Label>Xem trước vị trí mobile</Label>
                  <div className="relative h-24 w-full rounded-lg border-2 border-dashed border-gray-300 bg-gray-50">
                    {/* Mobile widget preview */}
                    <div
                      className="absolute"
                      style={{
                        bottom: `${config.mobilePositionBottomSpacing}px`,
                        [config.mobilePositionAlignTo === EPositionAlignTo.LEFT ? "left" : "right"]:
                          `${config.mobilePositionSideSpacing}px`,
                      }}
                    >
                      {config.mobileMinimizedWindow === EMinimizedWindowType.BUBBLE ? (
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg"
                          style={{ backgroundColor: config.themeColor }}
                        >
                          <MessageCircle className="h-5 w-5" />
                        </div>
                      ) : (
                        <div
                          className="flex items-center justify-center rounded-lg px-3 py-1.5 text-sm font-semibold text-white shadow-lg"
                          style={{ backgroundColor: config.themeColor }}
                        >
                          Chat
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* Thông tin bổ sung */}
        <div className="rounded-lg bg-blue-50 p-3 text-sm text-gray-600">
          <p>
            <strong>Lưu ý:</strong> Cài đặt mobile sẽ áp dụng cho màn hình có độ rộng dưới 768px.
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Giống như desktop: Sử dụng cài đặt của desktop</li>
            <li>Tùy chỉnh riêng: Có thể cấu hình khác biệt cho mobile</li>
            <li>Khoảng cách mobile thường nhỏ hơn desktop</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
