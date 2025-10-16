import { useRef } from "react";
import { Image as ImageIcon } from "lucide-react";
import { AttachmentFile, ImageButtonProps } from "./types";

export const ImageButton = ({ onFileSelect }: ImageButtonProps) => {
  const imageInputRef = useRef<HTMLInputElement>(null);

  const allowedMimetypes: string[] = ["image/jpeg", "image/png", "image/webp"];

  const handleClick = () => {
    imageInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const validFiles = Array.from(files).filter((file) => allowedMimetypes.includes(file.type));

    if (validFiles.length === 0) {
      alert("Không có file nào được chấp nhận. Vui lòng chọn file có định dạng được hỗ trợ.");
      e.target.value = "";
      return;
    }

    if (validFiles.length < files.length) {
      alert(`Chỉ ${validFiles.length}/${files.length} file được chấp nhận. Các file không được hỗ trợ đã bị bỏ qua.`);
    }

    const attachmentFiles: AttachmentFile[] = validFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: "image",
      mimeType: file.type,
      url: URL.createObjectURL(file),
      file,
    }));

    onFileSelect(attachmentFiles);
    e.target.value = "";
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="text-primary hover:bg-primary/10 flex items-center justify-center rounded border p-2"
        title="Chọn hình ảnh"
      >
        <ImageIcon className="h-full w-full" />
      </button>
      <input
        ref={imageInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={handleImageChange}
        className="hidden"
      />
    </>
  );
};
