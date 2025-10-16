import { IFile } from "@/lib/types/file";
import { Archive, FileImage, FileText, FileVideo, Music, Paperclip } from "lucide-react";

export default function FilesMessage({ files, variant }: { files: IFile[]; variant: "own" | "other" }) {
  const items = files || [];

  // Hàm lấy icon theo mimetype
  const getFileIcon = (mimetype: string) => {
    if (!mimetype) return <FileText className="h-4 w-4" />;

    const type = mimetype.toLowerCase();

    if (type.startsWith("image/")) {
      return <FileImage className="h-4 w-4" />;
    } else if (type.startsWith("video/")) {
      return <FileVideo className="h-4 w-4" />;
    } else if (type.startsWith("audio/")) {
      return <Music className="h-4 w-4" />;
    } else if (
      type.includes("zip") ||
      type.includes("rar") ||
      type.includes("7z") ||
      type.includes("tar") ||
      type.includes("gz")
    ) {
      return <Archive className="h-4 w-4" />;
    } else if (type.includes("pdf") || type.includes("doc") || type.includes("txt") || type.includes("rtf")) {
      return <FileText className="h-4 w-4" />;
    } else {
      return <Paperclip className="h-4 w-4" />;
    }
  };

  return (
    <div className="mt-1 space-y-1.5">
      {items.map((f, idx) => {
        const name = f.originalname || f.filename || `file-${idx + 1}`;
        const size = f.sizeDisplay || "";
        const type = f.mimetype || "";

        return (
          <div
            key={f._id}
            className={`flex items-center gap-3 rounded-md bg-neutral-200 px-3 py-2 text-[12px] text-neutral-900 transition-colors`}
          >
            {/* Icon bên trái */}
            <div className="flex-shrink-0">{getFileIcon(type)}</div>

            {/* Thông tin bên phải */}
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="truncate font-medium" title={name}>
                {name}
              </div>
              <div className="truncate text-[11px] opacity-80" title={size}>
                {size}
              </div>
              <div className="truncate text-[11px] opacity-70" title={type}>
                {type}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-shrink-0 items-center gap-1 whitespace-nowrap">
              <a href={f.url} target="_blank" rel="noreferrer" className={`hover:underline`}>
                Mở
              </a>
              <span className={`hover:underline`}>·</span>
              <a href={f.url} download className={`hover:underline`}>
                Tải
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
