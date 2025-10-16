"use client";

import { useState, forwardRef, useImperativeHandle, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { IWidget } from "@/lib/types/widget";

interface LogoSettingsProps {
  config: IWidget;
  onUpdate: (updates: Partial<IWidget>) => void;
}

export interface LogoSettingsRef {
  getPendingFile: () => File | null;
  hasPendingFile: boolean;
}

export const LogoSettings = forwardRef<LogoSettingsRef, LogoSettingsProps>(({ config, onUpdate }, ref) => {
  const [logoPreview, setLogoPreview] = useState<string | null>(config.logoUrl);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  // Sync logoPreview với config.logoUrl khi config thay đổi
  useEffect(() => {
    setLogoPreview(config.logoUrl);
  }, [config.logoUrl]);

  // Xử lý chọn logo (chỉ lưu file tạm thời)
  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Kiểm tra loại file
      if (!file.type.startsWith("image/")) {
        alert("Vui lòng chọn file hình ảnh");
        return;
      }

      // Kiểm tra kích thước file (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert("Kích thước file không được vượt quá 2MB");
        return;
      }

      // Lưu file tạm thời và tạo preview
      setPendingFile(file);
      const previewUrl = URL.createObjectURL(file);
      setLogoPreview(previewUrl);

      // Cập nhật config với URL tạm thời (sẽ được thay thế khi upload)
      onUpdate({ logoUrl: previewUrl });
    }
  };

  // Xóa logo
  const handleRemoveLogo = () => {
    setLogoPreview(null);
    setPendingFile(null);
    onUpdate({ logoUrl: null });
  };

  // Cập nhật tiêu đề thanh
  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ barTitle: event.target.value || null });
  };

  // Expose pending file để component cha có thể gọi
  useImperativeHandle(ref, () => ({
    getPendingFile: () => pendingFile,
    hasPendingFile: !!pendingFile,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <ImageIcon className="mr-2 h-5 w-5" aria-hidden="true" />
          Logo và Tiêu đề
        </CardTitle>
        <CardDescription>Tùy chỉnh logo và tiêu đề hiển thị trên widget chat</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Logo Upload */}
        <div className="space-y-4">
          <Label htmlFor="logo">Logo Widget</Label>

          {/* Logo Preview */}
          {logoPreview && (
            <div className="relative inline-block">
              <Image
                src={logoPreview}
                alt="Logo preview"
                width={64}
                height={64}
                className="h-16 w-16 rounded-lg border-2 border-gray-200 object-cover"
              />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute -top-2 -right-2 h-6 w-6 p-0"
                onClick={handleRemoveLogo}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}

          {/* Upload Button */}
          <div className="flex items-center space-x-2">
            <Button
              type="button"
              variant="outline"
              className="relative"
              onClick={() => document.getElementById("logo-upload")?.click()}
            >
              <Upload className="mr-2 h-4 w-4" />
              {logoPreview ? "Thay đổi logo" : "Chọn logo"}
            </Button>
            <input id="logo-upload" type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
            {logoPreview && (
              <Button type="button" variant="ghost" size="sm" onClick={handleRemoveLogo}>
                Xóa logo
              </Button>
            )}
          </div>

          <p className="text-sm text-gray-500">
            Định dạng hỗ trợ: JPG, PNG, GIF. Kích thước tối đa: 2MB. Khuyến nghị: 64x64px
          </p>
        </div>

        {/* Bar Title */}
        <div className="space-y-2">
          <Label htmlFor="barTitle">Tiêu đề thanh chat</Label>
          <Input
            id="barTitle"
            type="text"
            placeholder="Nhập tiêu đề hiển thị trên thanh chat..."
            value={config.barTitle || ""}
            onChange={handleTitleChange}
            maxLength={50}
          />
          <p className="text-sm text-gray-500">Tiêu đề sẽ hiển thị trên thanh chat khi widget được thu nhỏ</p>
        </div>
      </CardContent>
    </Card>
  );
});

LogoSettings.displayName = "LogoSettings";
