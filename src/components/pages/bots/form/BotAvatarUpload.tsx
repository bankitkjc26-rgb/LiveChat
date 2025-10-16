"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/shared/Avatar";
import { Camera, Upload, X } from "lucide-react";

interface BotAvatarUploadProps {
  currentAvatarUrl?: string | null;
  fullName?: string;
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
  disabled?: boolean;
}

export const BotAvatarUpload = ({
  currentAvatarUrl,
  fullName = "Bot",
  onFileSelect,
  selectedFile,
  disabled = false,
}: BotAvatarUploadProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Vui lòng chọn file ảnh");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File ảnh không được vượt quá 5MB");
        return;
      }

      onFileSelect(file);

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveFile = () => {
    onFileSelect(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const displayAvatarUrl = previewUrl || currentAvatarUrl;

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Avatar Display */}
      <div className="relative">
        <Avatar fullName={fullName} avatarUrl={displayAvatarUrl} size="xl" variant="primary" />

        {/* Upload Overlay */}
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity hover:opacity-100">
          <Camera className="h-6 w-6 text-white" />
        </div>
      </div>

      {/* Upload Controls */}
      <div className="flex items-center space-x-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleUploadClick}
          disabled={disabled}
          className="h-8"
        >
          <Upload className="mr-2 h-4 w-4" />
          {selectedFile ? "Thay đổi" : "Tải lên"}
        </Button>

        {selectedFile && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRemoveFile}
            disabled={disabled}
            className="h-8 text-red-600 hover:text-red-700"
          >
            <X className="mr-2 h-4 w-4" />
            Xóa
          </Button>
        )}
      </div>

      {/* File Info */}
      {selectedFile && (
        <div className="text-center">
          <p className="text-sm text-gray-600">{selectedFile.name}</p>
          <p className="text-xs text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
};
