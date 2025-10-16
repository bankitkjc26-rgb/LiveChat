"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Bold, Italic, Underline, Link, Smile, Type } from "lucide-react";
import { $getRoot, $createTextNode } from "lexical";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { FORMAT_TEXT_COMMAND } from "lexical";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface RichTextEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

// Toolbar sử dụng Lexical extensions
function ToolbarPlugin({ disabled }: { disabled?: boolean }) {
  const [editor] = useLexicalComposerContext();
  const [showFontDialog, setShowFontDialog] = React.useState(false);
  const [showEmojiDialog, setShowEmojiDialog] = React.useState(false);
  const [fontSize, setFontSize] = React.useState("16");
  const [fontColor, setFontColor] = React.useState("#000000");
  const [fontFamily, setFontFamily] = React.useState("Arial");

  const formatText = (format: "bold" | "italic" | "underline") => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
  };

  const insertLink = () => {
    const url = prompt("Nhập URL:");
    if (url) {
      // Sử dụng Lexical Link extension
      editor.update(() => {
        const textNode = $createTextNode(url);
        textNode.setStyle(
          `color: ${fontColor}; font-family: ${fontFamily}; font-size: ${fontSize}px; text-decoration: underline;`,
        );
        const root = $getRoot();
        root.append(textNode);
      });
    }
  };

  const insertEmoji = (emoji: string) => {
    editor.update(() => {
      const textNode = $createTextNode(emoji);
      textNode.setStyle(`font-size: ${fontSize}px;`);
      editor.getEditorState().read(() => {
        const root = $getRoot();
        root.append(textNode);
      });
    });
    setShowEmojiDialog(false);
  };

  const applyFontStyle = () => {
    editor.update(() => {
      const root = $getRoot();
      const textNodes = root.getAllTextNodes();
      textNodes.forEach((node) => {
        node.setStyle(`color: ${fontColor}; font-family: ${fontFamily}; font-size: ${fontSize}px;`);
      });
    });
    setShowFontDialog(false);
  };

  const commonEmojis = [
    "😀",
    "😃",
    "😄",
    "😁",
    "😆",
    "😅",
    "😂",
    "🤣",
    "😊",
    "😇",
    "🙂",
    "🙃",
    "😉",
    "😌",
    "😍",
    "🥰",
    "😘",
    "😗",
    "😙",
    "😚",
    "😋",
    "😛",
    "😝",
    "😜",
    "🤪",
    "🤨",
    "🧐",
    "🤓",
    "😎",
    "🤩",
    "🥳",
    "😏",
    "😒",
    "😞",
    "😔",
    "😟",
    "😕",
    "🙁",
    "☹️",
    "😣",
    "😖",
    "😫",
    "😩",
    "🥺",
    "😢",
    "😭",
    "😤",
    "😠",
    "😡",
    "🤬",
  ];

  const fontFamilies = [
    "Arial",
    "Helvetica",
    "Times New Roman",
    "Courier New",
    "Verdana",
    "Georgia",
    "Palatino",
    "Garamond",
    "Bookman",
    "Comic Sans MS",
    "Trebuchet MS",
    "Arial Black",
    "Impact",
    "Lucida Console",
    "Monaco",
  ];

  return (
    <div className="border-border flex flex-wrap items-center gap-1 border-b p-2">
      {/* Text Formatting */}
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => formatText("bold")}
          disabled={disabled}
          title="In đậm (Ctrl+B)"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => formatText("italic")}
          disabled={disabled}
          title="In nghiêng (Ctrl+I)"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => formatText("underline")}
          disabled={disabled}
          title="Gạch chân (Ctrl+U)"
        >
          <Underline className="h-4 w-4" />
        </Button>
      </div>

      {/* Separator */}
      <div className="bg-border mx-1 h-6 w-px" />

      {/* Font & Style */}
      <div className="flex items-center gap-1">
        <Dialog open={showFontDialog} onOpenChange={setShowFontDialog}>
          <DialogTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              disabled={disabled}
              title="Chỉnh font"
            >
              <Type className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Chỉnh font</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="font-family" className="text-right">
                  Font
                </Label>
                <select
                  id="font-family"
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="col-span-3 rounded border px-2 py-1"
                >
                  {fontFamilies.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="font-size" className="text-right">
                  Size
                </Label>
                <Input
                  id="font-size"
                  type="number"
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className="col-span-3"
                  min="8"
                  max="72"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="font-color" className="text-right">
                  Color
                </Label>
                <Input
                  id="font-color"
                  type="color"
                  value={fontColor}
                  onChange={(e) => setFontColor(e.target.value)}
                  className="col-span-3 h-10"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowFontDialog(false)}>
                Hủy
              </Button>
              <Button onClick={applyFontStyle}>Áp dụng</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showEmojiDialog} onOpenChange={setShowEmojiDialog}>
          <DialogTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              disabled={disabled}
              title="Chèn emoji"
            >
              <Smile className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Chọn emoji</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-10 gap-2 py-4">
              {commonEmojis.map((emoji) => (
                <Button
                  key={emoji}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-lg"
                  onClick={() => insertEmoji(emoji)}
                >
                  {emoji}
                </Button>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={insertLink}
          disabled={disabled}
          title="Chèn liên kết"
        >
          <Link className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// Plugin để xử lý onChange
function OnChangePluginWrapper({ onChange }: { onChange?: (value: string) => void }) {
  const handleChange = (editorState: any) => {
    editorState.read(() => {
      const root = $getRoot();
      const htmlString = root.getTextContent();
      onChange?.(htmlString);
    });
  };

  return <OnChangePlugin onChange={handleChange} />;
}

// Plugin để set initial value
function InitialValuePlugin({ value }: { value?: string }) {
  const [editor] = useLexicalComposerContext();

  React.useEffect(() => {
    if (value) {
      editor.update(() => {
        const root = $getRoot();
        root.clear();
        root.append($createTextNode(value));
      });
    }
  }, [editor, value]);

  return null;
}

export const RichTextEditor = React.forwardRef<HTMLDivElement, RichTextEditorProps>(
  ({ value = "", onChange, placeholder = "Nhập nội dung...", className, disabled, ...props }) => {
    const initialConfig = {
      namespace: "RichTextEditor",
      theme: {
        text: {
          bold: "font-bold",
          italic: "italic",
          underline: "underline",
        },
        // Hỗ trợ styling cho font
        paragraph: "mb-2",
        quote: "border-l-4 border-gray-300 pl-4 italic text-gray-600",
        link: "text-blue-600 underline hover:text-blue-800",
      },
      onError: (error: Error) => {
        console.error("Lexical error:", error);
      },
      editable: !disabled,
    };

    return (
      <div className={cn("border-input bg-background rounded-md border", className)} {...props}>
        <LexicalComposer initialConfig={initialConfig}>
          <ToolbarPlugin disabled={disabled} />
          <div className="relative">
            <RichTextPlugin
              contentEditable={
                <ContentEditable
                  className={cn(
                    "focus:ring-ring min-h-[100px] px-3 py-2 text-base focus:ring-1 focus:outline-none",
                    "prose prose-sm max-w-none",
                    disabled && "cursor-not-allowed opacity-50",
                  )}
                  style={{
                    minHeight: "100px",
                  }}
                />
              }
              placeholder={
                <div className="text-muted-foreground pointer-events-none absolute inset-0 px-3 py-2 text-base">
                  {placeholder}
                </div>
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
            <OnChangePluginWrapper onChange={onChange} />
            <InitialValuePlugin value={value} />
            <HistoryPlugin />
            <AutoFocusPlugin />
            <LinkPlugin />
            <ListPlugin />
            <MarkdownShortcutPlugin />
          </div>
        </LexicalComposer>
      </div>
    );
  },
);

RichTextEditor.displayName = "RichTextEditor";

// Component để hiển thị HTML content đã format
interface FormattedTextProps {
  content: string;
  className?: string;
}

export const FormattedText = ({ content, className }: FormattedTextProps) => {
  return <div className={cn("prose prose-sm max-w-none", className)} dangerouslySetInnerHTML={{ __html: content }} />;
};
