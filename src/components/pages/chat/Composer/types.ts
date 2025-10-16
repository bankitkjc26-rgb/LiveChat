export type AttachmentFile = {
  id: string;
  name: string;
  size: number;
  type: "image" | "file";
  mimeType: string;
  url: string;
  file: File;
  fieldId?: string;
};

export type FileButtonProps = {
  onFileSelect: (files: AttachmentFile[]) => void;
};

export type ImageButtonProps = {
  onFileSelect: (files: AttachmentFile[]) => void;
};

export type AttachmentPreviewProps = {
  images: AttachmentFile[];
  files: AttachmentFile[];
  onRemoveImage: (id: string) => void;
  onRemoveFile: (id: string) => void;
};

export type EmojiButtonProps = {
  onEmojiSelect: (emoji: string) => void;
};

export type ApiRef = {
  getValue: () => string;
  concatValue: (value: string) => void;
  resetValue: () => void;
};
