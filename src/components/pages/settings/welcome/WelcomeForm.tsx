"use client";

import { useState, forwardRef, useImperativeHandle, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, X, Image as ImageIcon, MessageSquare, Type } from "lucide-react";
import { IWelcomeSetting } from "@/lib/types/welcome-setting";
import { RichTextEditor } from "@/components/shared/RichTextEditor";

interface WelcomeFormProps {
  initialData: IWelcomeSetting;
  onUpdate: (updates: Partial<IWelcomeSetting>) => void;
}

export interface WelcomeFormRef {
  getPendingFile: () => File | null;
  hasPendingFile: boolean;
}

export const WelcomeForm = forwardRef<WelcomeFormRef, WelcomeFormProps>(({ initialData, onUpdate }, ref) => {
  const [logoPreview, setLogoPreview] = useState<string | null>(initialData.logoUrl);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  // Sync logoPreview với initialData.logoUrl khi data thay đổi
  useEffect(() => {
    setLogoPreview(initialData.logoUrl);
  }, [initialData.logoUrl]);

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

  // Cập nhật header title
  const handleHeaderTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ headerTitle: event.target.value || null });
  };

  // Cập nhật message top
  const handleMessageTopChange = (value: string) => {
    onUpdate({ messageTop: value || null });
  };

  // Cập nhật message bottom
  const handleMessageBottomChange = (value: string) => {
    onUpdate({ messageBottom: value || null });
  };

  // Expose pending file để component cha có thể gọi
  useImperativeHandle(ref, () => ({
    getPendingFile: () => pendingFile,
    hasPendingFile: !!pendingFile,
  }));

  return (
    <div className="space-y-6">
      {/* Logo và Header Title */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <ImageIcon className="mr-2 h-5 w-5" aria-hidden="true" />
            Logo và Tiêu đề
          </CardTitle>
          <CardDescription>Tùy chỉnh logo và tiêu đề hiển thị trên màn hình chào mừng</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Logo Upload */}
          <div className="space-y-4">
            <Label htmlFor="logo">Logo</Label>

            {/* Logo Preview */}
            {logoPreview && (
              <div className="relative inline-block">
                <Image
                  src={logoPreview}
                  alt="Logo preview"
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-lg border-2 border-gray-200 object-cover"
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
              Định dạng hỗ trợ: JPG, PNG, GIF. Kích thước tối đa: 2MB. Khuyến nghị: 80x80px
            </p>
          </div>

          {/* Header Title */}
          <div className="space-y-2">
            <Label htmlFor="headerTitle">Tiêu đề chính</Label>
            <Input
              id="headerTitle"
              type="text"
              placeholder="Nhập tiêu đề chính..."
              value={initialData.headerTitle || ""}
              onChange={handleHeaderTitleChange}
              maxLength={100}
            />
            <p className="text-sm text-gray-500">Tiêu đề sẽ hiển thị nổi bật trên màn hình chào mừng</p>
          </div>
        </CardContent>
      </Card>

      {/* Message Top */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="mr-2 h-5 w-5 text-blue-600" />
            Tin nhắn phía trên
          </CardTitle>
          <CardDescription>Nội dung tin nhắn hiển thị phía trên form đăng ký</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Nội dung tin nhắn</Label>
            <p className="text-sm text-gray-500">
              Tin nhắn sẽ hiển thị phía trên form đăng ký. Sử dụng các nút formatting để làm nổi bật nội dung.
            </p>
            <RichTextEditor
              placeholder="Nhập nội dung tin nhắn phía trên..."
              value={initialData.messageTop || ""}
              onChange={handleMessageTopChange}
            />
          </div>
        </CardContent>
      </Card>

      {/* Message Bottom */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Type className="mr-2 h-5 w-5 text-green-600" />
            Tin nhắn phía dưới
          </CardTitle>
          <CardDescription>Nội dung tin nhắn hiển thị phía dưới form đăng ký</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Nội dung tin nhắn</Label>
            <p className="text-sm text-gray-500">
              Tin nhắn sẽ hiển thị phía dưới form đăng ký. Sử dụng các nút formatting để làm nổi bật nội dung.
            </p>
            <RichTextEditor
              placeholder="Nhập nội dung tin nhắn phía dưới..."
              value={initialData.messageBottom || ""}
              onChange={handleMessageBottomChange}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

WelcomeForm.displayName = "WelcomeForm";
