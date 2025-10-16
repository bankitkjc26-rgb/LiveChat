import { IFormField } from "@/lib/types/form-field";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Control } from "react-hook-form";
import { AttachmentFile } from "../../../Composer/types";
import { AttachmentPreview } from "../../../Composer/AttachmentPreview";
import { Upload } from "lucide-react";

interface Props {
  field: IFormField;
  control: Control<any>;
  images: AttachmentFile[];
  setImages: React.Dispatch<React.SetStateAction<AttachmentFile[]>>;
  files: AttachmentFile[];
  setFiles: React.Dispatch<React.SetStateAction<AttachmentFile[]>>;
}

export default function AttachmentField({ field, control, images, setImages, files, setFiles }: Props) {
  const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
  const allowedFileTypes = [
    "video/mp4",
    "video/quicktime",
    "audio/mpeg",
    "audio/wav",
    "audio/x-wav",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/plain",
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, formField: any) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      // Lọc files theo loại được phép
      const validFiles = selectedFiles.filter((file) => {
        return allowedImageTypes.includes(file.type) || allowedFileTypes.includes(file.type);
      });

      if (validFiles.length === 0) {
        alert(
          "Chỉ được phép upload các file: ảnh (JPEG, PNG, WebP), video (MP4, MOV), audio (MP3, WAV), PDF, Word, Excel, hoặc text files.",
        );
        return;
      }

      const attachmentFiles: AttachmentFile[] = validFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type.startsWith("image/") ? "image" : "file",
        mimeType: file.type,
        url: URL.createObjectURL(file),
        file: file,
        fieldId: field._id,
      }));

      const newImages = attachmentFiles.filter((file) => file.type === "image");
      const newFiles = attachmentFiles.filter((file) => file.type === "file");

      setImages((prev) => [...prev, ...newImages]);
      setFiles((prev) => [...prev, ...newFiles]);

      formField.onChange(validFiles.map((f) => f.name).join(", "));
    }
  };

  const handleRemoveImage = (id: string, formField: any) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    const fieldImages = images.filter((img) => img.fieldId === field._id);
    const fieldFiles = files.filter((file) => file.fieldId === field._id);
    const remainingFiles = [...fieldImages, ...fieldFiles].filter((f) => f.id !== id);
    formField.onChange(remainingFiles.map((f) => f.name).join(", "));
  };

  const handleRemoveFile = (id: string, formField: any) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
    const fieldImages = images.filter((img) => img.fieldId === field._id);
    const fieldFiles = files.filter((file) => file.fieldId === field._id);
    const remainingFiles = [...fieldImages, ...fieldFiles].filter((f) => f.id !== id);
    formField.onChange(remainingFiles.map((f) => f.name).join(", "));
  };

  return (
    <FormField
      key={field._id}
      control={control}
      name={field._id}
      render={({ field: formField }) => {
        // Lấy files của field này
        const fieldImages = images.filter((img) => img.fieldId === field._id);
        const fieldFiles = files.filter((file) => file.fieldId === field._id);

        return (
          <FormItem>
            <FormLabel className="text-sm font-medium">
              {field.label}
              {field.required && <span className="ml-1 text-red-500">*</span>}
            </FormLabel>
            <FormControl>
              <div className="space-y-3">
                {/* File Input Button */}
                <div className="relative">
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,audio/mpeg,audio/wav,audio/x-wav,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain"
                    onChange={(e) => handleFileSelect(e, formField)}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    id={`file-input-${field._id}`}
                  />
                  <Button type="button" variant="outline" className="w-full justify-center gap-2" asChild>
                    <label htmlFor={`file-input-${field._id}`} className="cursor-pointer">
                      <Upload className="h-4 w-4" />
                      Chọn files
                    </label>
                  </Button>
                </div>

                {/* Preview files của field này */}
                {(fieldImages.length > 0 || fieldFiles.length > 0) && (
                  <AttachmentPreview
                    images={fieldImages}
                    files={fieldFiles}
                    onRemoveImage={(id) => handleRemoveImage(id, formField)}
                    onRemoveFile={(id) => handleRemoveFile(id, formField)}
                  />
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
