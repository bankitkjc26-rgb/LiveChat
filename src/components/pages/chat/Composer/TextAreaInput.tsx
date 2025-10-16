import { useImperativeHandle, useRef, useState } from "react";

export type ApiRef = {
  getValue: () => string;
  concatValue: (value: string) => void;
};

export type TextAreaInputProps = {
  apiRef: React.RefObject<ApiRef | null>;
  onSendMessage: () => void;
};

export const TextAreaInput = ({ apiRef, onSendMessage }: TextAreaInputProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [height] = useState({
    min: 42,
    max: 120,
  });

  useImperativeHandle(
    apiRef,
    () => ({
      getValue: () => {
        if (!textareaRef.current) return "";
        const value = textareaRef.current.value;
        return value.trim();
      },
      concatValue: (value: string) => {
        if (!textareaRef.current) return;
        textareaRef.current.value += value;
      },
      resetValue: () => {
        if (!textareaRef.current) return;
        textareaRef.current.value = "";
      },
    }),
    [],
  );

  const handleTextareaResize = () => {
    if (!textareaRef.current) return;
    const max = Math.max(textareaRef.current.scrollHeight, height.min);
    const min = Math.min(max, height.max);
    textareaRef.current.style.height = min + "px";
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();

      if (!textareaRef.current) return;
      textareaRef.current.style.height = height.min + "px";
    }
  };

  return (
    <div className="flex-1">
      <textarea
        id="message-input"
        name="message-input"
        ref={textareaRef}
        placeholder="Nhập tin nhắn..."
        className="w-full resize-none rounded border px-2 py-2 align-top text-base leading-none focus:ring-1 focus:ring-gray-400 focus:outline-none"
        rows={1}
        style={{ minHeight: height.min + "px" }}
        onInput={handleTextareaResize}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
