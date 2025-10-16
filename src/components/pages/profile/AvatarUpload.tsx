"use client";

import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/shared/Avatar";
import { Camera, X } from "lucide-react";
import { toast } from "sonner";

interface AvatarUploadProps {
  currentAvatarUrl?: string | null;
  fullName?: string;
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
  disabled?: boolean;
}

export const AvatarUpload = ({
  currentAvatarUrl,
  fullName,
  onFileSelect,
  selectedFile,
  disabled = false,
}: AvatarUploadProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Chỉ hỗ trợ file ảnh định dạng JPG, PNG hoặc WebP");
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast.error("Kích thước file không được vượt quá 5MB");
      return;
    }

    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onFileSelect(file);

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemoveFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    onFileSelect(null);
  };

  // Clean up preview URL when component unmounts or selectedFile changes
  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Reset preview when selectedFile is cleared
  React.useEffect(() => {
    if (!selectedFile && previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  }, [selectedFile, previewUrl]);

  // Determine which avatar to show
  const displayAvatarUrl = previewUrl || currentAvatarUrl;

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <Avatar fullName={fullName} avatarUrl={displayAvatarUrl} size="xl" variant="primary" />
        {previewUrl && (
          <div className="absolute -top-2 -right-2">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={handleRemoveFile}
              className="h-6 w-6 rounded-full p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleFileSelect}
          disabled={disabled}
          className="flex items-center gap-2"
        >
          <Camera className="h-4 w-4" />
          {previewUrl ? "Chọn ảnh khác" : "Thay đổi avatar"}
        </Button>

        <p className="text-xs text-gray-500">
          {previewUrl ? "Ảnh đã chọn, nhấn 'Cập nhật' để lưu" : "Hỗ trợ JPG, PNG, WebP. Tối đa 5MB"}
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
