"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Monitor, AlignLeft, AlignRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import { IWidget, EMinimizedWindowType, EPositionAlignTo } from "@/lib/types/widget";

interface PositionSettingsProps {
  config: IWidget;
  onUpdate: (updates: Partial<IWidget>) => void;
}

export function PositionSettings({ config, onUpdate }: PositionSettingsProps) {
  const handleMinimizedWindowChange = (value: string) => {
    onUpdate({ minimizedWindow: value as EMinimizedWindowType });
  };

  const handlePositionAlignChange = (value: string) => {
    onUpdate({ positionAlignTo: value as EPositionAlignTo });
  };

  const handleSideSpacingChange = (value: number[]) => {
    onUpdate({ positionSideSpacing: value[0] });
  };

  const handleBottomSpacingChange = (value: number[]) => {
    onUpdate({ positionBottomSpacing: value[0] });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Monitor className="h-5 w-5" />
          Cấu hình vị trí Desktop
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Kiểu hiển thị widget */}
        <div className="space-y-3">
          <Label>Kiểu hiển thị widget</Label>
          <Select value={config.minimizedWindow} onValueChange={handleMinimizedWindowChange}>
            <SelectTrigger>
              <SelectValue placeholder="Chọn kiểu hiển thị" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={EMinimizedWindowType.BUBBLE}>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Dạng tròn</span>
                </div>
              </SelectItem>
              <SelectItem value={EMinimizedWindowType.BAR}>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Dạng thanh ngang</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Vị trí căn chỉnh */}
        <div className="space-y-3">
          <Label>Vị trí căn chỉnh</Label>
          <div className="flex gap-3">
            <button
              onClick={() => handlePositionAlignChange(EPositionAlignTo.LEFT)}
              className={`flex-1 rounded-lg border p-3 transition-all ${
                config.positionAlignTo === EPositionAlignTo.LEFT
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
              onClick={() => handlePositionAlignChange(EPositionAlignTo.RIGHT)}
              className={`flex-1 rounded-lg border p-3 transition-all ${
                config.positionAlignTo === EPositionAlignTo.RIGHT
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

        {/* Khoảng cách từ cạnh */}
        <div className="space-y-3">
          <Label>Khoảng cách từ cạnh: {config.positionSideSpacing}px</Label>
          <Slider
            value={[config.positionSideSpacing]}
            onValueChange={handleSideSpacingChange}
            max={100}
            min={0}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>0px</span>
            <span>100px</span>
          </div>
        </div>

        {/* Khoảng cách từ dưới */}
        <div className="space-y-3">
          <Label>Khoảng cách từ dưới: {config.positionBottomSpacing}px</Label>
          <Slider
            value={[config.positionBottomSpacing]}
            onValueChange={handleBottomSpacingChange}
            max={100}
            min={0}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>0px</span>
            <span>100px</span>
          </div>
        </div>

        {/* Preview vị trí */}
        <div className="space-y-3">
          <Label>Xem trước vị trí</Label>
          <div className="relative h-32 w-full rounded-lg border-2 border-dashed border-gray-300 bg-gray-50">
            {/* Widget preview */}
            <div
              className={`absolute bottom-${config.positionBottomSpacing / 4} ${
                config.positionAlignTo === EPositionAlignTo.LEFT
                  ? `left-${config.positionSideSpacing / 4}`
                  : `right-${config.positionSideSpacing / 4}`
              }`}
              style={{
                bottom: `${config.positionBottomSpacing}px`,
                [config.positionAlignTo === EPositionAlignTo.LEFT ? "left" : "right"]:
                  `${config.positionSideSpacing}px`,
              }}
            >
              {config.minimizedWindow === EMinimizedWindowType.BUBBLE ? (
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
                  style={{ backgroundColor: config.themeColor }}
                >
                  {config.logoUrl ? (
                    <Image
                      src={config.logoUrl}
                      alt="Logo"
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <MessageCircle className="h-6 w-6" />
                  )}
                </div>
              ) : (
                <div
                  className="flex items-center gap-2 rounded-lg px-4 py-2 font-semibold text-white shadow-lg"
                  style={{ backgroundColor: config.themeColor }}
                >
                  {config.logoUrl && (
                    <Image
                      src={config.logoUrl}
                      alt="Logo"
                      width={24}
                      height={24}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  )}
                  <span>{config.barTitle || "Chat với chúng tôi"}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Thông tin bổ sung */}
        <div className="rounded-lg bg-blue-50 p-3 text-sm text-gray-600">
          <p>
            <strong>Lưu ý:</strong> Cài đặt này chỉ áp dụng cho màn hình desktop.
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Bubble: Widget hiển thị dạng nút tròn</li>
            <li>Bar: Widget hiển thị dạng thanh ngang</li>
            <li>Khoảng cách được tính từ cạnh màn hình</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
