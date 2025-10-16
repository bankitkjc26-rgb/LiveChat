import { useRef } from "react";
import { Paperclip } from "lucide-react";
import { AttachmentFile, FileButtonProps } from "./types";

export const FileButton = ({ onFileSelect }: FileButtonProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedMimetypes: string[] = [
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

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      type: "file",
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
        title="Đính kèm file"
      >
        <Paperclip className="h-full w-full" />
      </button>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="video/mp4,video/quicktime,audio/mpeg,audio/wav,audio/x-wav,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain"
        onChange={handleFileChange}
        className="hidden"
      />
    </>
  );
};
