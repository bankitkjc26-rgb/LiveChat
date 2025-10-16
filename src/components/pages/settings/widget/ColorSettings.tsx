"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Palette, MessageCircle } from "lucide-react";
import { IWidget } from "@/lib/types/widget";

interface ColorSettingsProps {
  config: IWidget;
  onUpdate: (updates: Partial<IWidget>) => void;
}

// Màu sắc mặc định cho widget
const DEFAULT_COLORS = [
  "#fb2c36", // Red
  "#3B82F6", // Blue
  "#10B981", // Green
  "#F59E0B", // Yellow
  "#8B5CF6", // Purple
  "#06B6D4", // Cyan
  "#F97316", // Orange
  "#EC4899", // Pink
  "#6B7280", // Gray
  "#000000", // Black
];

export function ColorSettings({ config, onUpdate }: ColorSettingsProps) {
  const handleColorChange = (color: string) => {
    onUpdate({ themeColor: color });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="h-5 w-5" />
          Cài đặt màu sắc
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Màu chủ đạo */}
        <div className="space-y-3">
          <Label htmlFor="theme-color">Màu chủ đạo của widget</Label>
          <div className="flex items-center gap-3">
            <Input
              id="theme-color"
              type="color"
              value={config.themeColor}
              onChange={(e) => handleColorChange(e.target.value)}
              className="h-10 w-16 cursor-pointer rounded border p-1"
            />
            <Input
              type="text"
              value={config.themeColor}
              onChange={(e) => handleColorChange(e.target.value)}
              placeholder="#fb2c36"
              className="flex-1"
            />
          </div>
        </div>

        {/* Màu sắc có sẵn */}
        <div className="space-y-3">
          <Label>Màu sắc có sẵn</Label>
          <div className="grid grid-cols-5 gap-3">
            {DEFAULT_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => handleColorChange(color)}
                className={`h-12 w-12 rounded-lg border-2 transition-all hover:scale-105 ${
                  config.themeColor === color
                    ? "border-gray-900 ring-2 ring-gray-300"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        {/* Preview màu */}
        <div className="space-y-3">
          <Label>Xem trước màu sắc</Label>
          <div className="rounded-lg border bg-gray-50 p-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: config.themeColor }}
              >
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <div className="font-medium">Widget Chat</div>
                <div className="text-sm text-gray-600">Màu chủ đạo: {config.themeColor}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Thông tin bổ sung */}
        <div className="rounded-lg bg-blue-50 p-3 text-sm text-gray-600">
          <p>
            <strong>Lưu ý:</strong> Màu sắc này sẽ được áp dụng cho:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Nút mở widget</li>
            <li>Thanh tiêu đề chat</li>
            <li>Các nút bấm trong widget</li>
            <li>Đường viền và highlight</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
