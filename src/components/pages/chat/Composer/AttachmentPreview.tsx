import { Paperclip, X } from "lucide-react";
import Image from "next/image";
import { AttachmentPreviewProps } from "./types";

export const AttachmentPreview = ({ images, files, onRemoveImage, onRemoveFile }: AttachmentPreviewProps) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getMimeTypeDisplay = (mimeType: string) => {
    return mimeType || "application/octet-stream";
  };

  return (
    <div className="space-y-3 overflow-x-auto border-b border-gray-100 p-3">
      {/* Ảnh ở trên - scroll ngang */}
      {images.length > 0 && (
        <div className="flex gap-2 pr-2 pb-2">
          {images.map((attachment) => (
            <div key={attachment.id} className="relative flex-shrink-0">
              <div className="h-20 w-20 overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={attachment.url}
                  alt={attachment.name}
                  width={80}
                  height={80}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              </div>
              <button
                onClick={() => onRemoveImage(attachment.id)}
                className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* File ở dưới - scroll ngang */}
      {files.length > 0 && (
        <div className="flex gap-2 pr-2 pb-2">
          {files.map((attachment) => (
            <div key={attachment.id} className="relative flex-shrink-0">
              <div className="flex h-20 w-60 items-center space-x-3 rounded-lg border border-gray-200 bg-gray-50 p-3 sm:w-64">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-blue-100 sm:h-12 sm:w-12">
                  <Paperclip className="h-4 w-4 text-blue-600 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  {/* Dòng 1: Tên file */}
                  <p className="truncate text-sm font-medium text-gray-900" title={attachment.name}>
                    {attachment.name}
                  </p>
                  {/* Dòng 2: MIME type */}
                  <p className="truncate text-xs text-gray-600" title={attachment.mimeType}>
                    {getMimeTypeDisplay(attachment.mimeType)}
                  </p>
                  {/* Dòng 3: File size */}
                  <p className="text-xs text-gray-500">{formatFileSize(attachment.size)}</p>
                </div>
              </div>
              <button
                onClick={() => onRemoveFile(attachment.id)}
                className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
