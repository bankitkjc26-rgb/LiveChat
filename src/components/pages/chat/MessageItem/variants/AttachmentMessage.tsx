import { IFile } from "@/lib/types/file";
import ImagesMessage from "./ImagesMessage";
import FilesMessage from "./FilesMessage";
import TextMessage from "./TextMessage";

interface AttachmentContent {
  text: string;
  files: IFile[];
  images: IFile[];
}

interface Props {
  content: AttachmentContent;
  variant: "own" | "other";
}

export default function AttachmentMessage({ content, variant }: Props) {
  const { text, files, images } = content;

  return (
    <div className="space-y-2">
      {/* Dòng 1: Hiển thị ảnh */}
      {images && images.length > 0 && <ImagesMessage files={images} variant={variant} />}

      {/* Dòng 2: Hiển thị file */}
      {files && files.length > 0 && <FilesMessage files={files} variant={variant} />}

      {/* Dòng 3: Hiển thị text */}
      {text && text.trim() && <TextMessage text={text} variant={variant} />}
    </div>
  );
}
