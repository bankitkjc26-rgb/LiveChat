"use client";

import { useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { AttachmentFile, ApiRef } from "./types";
import { FileButton } from "./FileButton";
import { ImageButton } from "./ImageButton";
import { EmojiButton } from "./EmojiButton";
import { AttachmentPreview } from "./AttachmentPreview";
import { TextAreaInput } from "./TextAreaInput";
import { useSocket } from "@/components/providers/SocketProvider";
import { useSendMessage } from "@/lib/queries/message";
import { cn } from "@/lib/utils";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { EContentType } from "@/lib/types/message";

interface ComposerProps {
  conversationId: string;
  onSendMessage: () => void;
}

export const Composer = ({ conversationId, onSendMessage }: ComposerProps) => {
  const textareaApiRef = useRef<ApiRef | null>(null);
  const [images, setImages] = useState<AttachmentFile[]>([]);
  const [files, setFiles] = useState<AttachmentFile[]>([]);
  const { socket, isConnected } = useSocket();
  const dedupe = useDedupe();
  const { sendMessage, isPending } = useSendMessage(conversationId);

  // Kiểm tra socket có sẵn sàng không
  const isSocketReady = socket && isConnected;

  const handleSendMessage = async () => {
    if (!isSocketReady || !textareaApiRef.current) return;

    const text = textareaApiRef.current.getValue();

    const isOnlyText = !images.length && !files.length && text;

    if (isOnlyText) {
      await sendMessage({
        content: text,
        contentType: EContentType.TEXT,
      });
    } else {
      await sendMessage({
        content: {
          text,
          files: files.map((file) => file.file),
          images: images.map((image) => image.file),
        },
        contentType: EContentType.ATTACHMENT,
      });
    }

    textareaApiRef.current.resetValue();
    setImages([]);
    setFiles([]);

    requestAnimationFrame(() => {
      onSendMessage();
    });
  };

  const handleEmojiSelect = (emoji: string) => {
    if (!textareaApiRef.current) return;
    textareaApiRef.current.concatValue(emoji);
  };

  const handleFileSelect = (selectedFiles: AttachmentFile[]) => {
    const newImages = selectedFiles.filter((file) => file.type === "image");
    const newFiles = selectedFiles.filter((file) => file.type === "file");

    setImages((prev) => [...prev, ...newImages]);
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((image) => image.id !== id));
  };

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  return (
    <div className="relative border-t bg-white">
      {/* Attachments Preview */}
      {(images.length > 0 || files.length > 0) && (
        <AttachmentPreview
          images={images}
          files={files}
          onRemoveImage={handleRemoveImage}
          onRemoveFile={handleRemoveFile}
        />
      )}

      <div className="p-2 sm:p-4">
        <div className="flex items-start justify-center space-x-1 sm:space-x-3">
          {/* File Attachment Button */}
          <FileButton onFileSelect={handleFileSelect} />

          {/* Image Button */}
          <ImageButton onFileSelect={handleFileSelect} />

          {/* Emoji Button */}
          <EmojiButton onEmojiSelect={handleEmojiSelect} />

          {/* Message Input Container */}
          <TextAreaInput apiRef={textareaApiRef} onSendMessage={handleSendMessage} />

          {/* Send Button */}
          <button
            onClick={() => dedupe(() => handleSendMessage())}
            disabled={!isSocketReady || isPending}
            className={cn(
              "flex items-center justify-center rounded border p-2",
              isSocketReady && !isPending
                ? "bg-primary hover:bg-primary/90 text-white"
                : "cursor-not-allowed bg-gray-300 text-gray-500",
            )}
            title={!isSocketReady ? "Đang kết nối..." : isPending ? "Đang gửi..." : "Gửi"}
          >
            {isPending ? <Loader2 className="h-full w-full animate-spin" /> : <Send className="h-full w-full" />}
          </button>
        </div>
      </div>
    </div>
  );
};
