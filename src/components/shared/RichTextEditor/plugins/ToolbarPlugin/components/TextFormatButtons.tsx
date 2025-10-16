import React from "react";
import { Bold, Italic, Underline, Strikethrough, Code, Link } from "lucide-react";
import { FORMAT_TEXT_COMMAND } from "lexical";

interface TextFormatButtonsProps {
  editor: any;
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  isStrikethrough: boolean;
  isCode: boolean;
  isLink: boolean;
  onInsertLink: () => void;
}

export function TextFormatButtons({
  editor,
  isBold,
  isItalic,
  isUnderline,
  isStrikethrough,
  isCode,
  isLink,
  onInsertLink,
}: TextFormatButtonsProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold");
        }}
        className={`flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed ${isBold ? "bg-white shadow-sm" : ""}`}
        aria-label="Format Bold"
      >
        <Bold className={`h-4 w-4 ${isBold ? "text-blue-600" : "text-gray-600"}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic");
        }}
        className={`flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed ${isItalic ? "bg-white shadow-sm" : ""}`}
        aria-label="Format Italics"
      >
        <Italic className={`h-4 w-4 ${isItalic ? "text-blue-600" : "text-gray-600"}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline");
        }}
        className={`flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed ${isUnderline ? "bg-white shadow-sm" : ""}`}
        aria-label="Format Underline"
      >
        <Underline className={`h-4 w-4 ${isUnderline ? "text-blue-600" : "text-gray-600"}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough");
        }}
        className={`flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed ${isStrikethrough ? "bg-white shadow-sm" : ""}`}
        aria-label="Format Strikethrough"
      >
        <Strikethrough className={`h-4 w-4 ${isStrikethrough ? "text-blue-600" : "text-gray-600"}`} />
      </button>
      <div className="mx-2 h-6 w-px bg-gray-200" />
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "code");
        }}
        className={`flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed ${isCode ? "bg-white shadow-sm" : ""}`}
        aria-label="Insert Code"
      >
        <Code className={`h-4 w-4 ${isCode ? "text-blue-600" : "text-gray-600"}`} />
      </button>
      <button
        onClick={onInsertLink}
        className={`flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed ${isLink ? "bg-white shadow-sm" : ""}`}
        aria-label="Insert Link"
      >
        <Link className={`h-4 w-4 ${isLink ? "text-blue-600" : "text-gray-600"}`} />
      </button>
    </div>
  );
}
