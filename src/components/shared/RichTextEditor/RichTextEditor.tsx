import TailwindTheme from "./themes/TailwindTheme";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import ToolbarPlugin from "./plugins/ToolbarPlugin/ToolbarPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { ListItemNode, ListNode } from "@lexical/list";
import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";

import CodeHighlightPlugin from "./plugins/CodeHighlightPlugin";
import LinkClickPlugin from "./plugins/LinkClickPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { $getRoot, $createParagraphNode, EditorState } from "lexical";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { useMemo, useRef, useState, useEffect } from "react";
import { $convertToMarkdownString, $convertFromMarkdownString, TRANSFORMERS } from "@lexical/markdown";
import { useDebounce } from "@/lib/hooks/useDebouce";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";

interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Nhập nội dung của bạn...",
}: RichTextEditorProps) {
  // Chỉ khởi tạo một lần với initial value
  const initialValueRef = useRef(value);

  // State để lưu markdown content
  const [markdownContent, setMarkdownContent] = useState<string>("");

  // Debounce markdown content
  const debouncedMarkdown = useDebounce(markdownContent, 500);

  // Gọi onChange khi debouncedMarkdown thay đổi
  useEffect(() => {
    if (onChange && debouncedMarkdown && debouncedMarkdown !== value) {
      onChange(debouncedMarkdown);
    }
  }, [debouncedMarkdown, onChange, value]);

  const editorState = useMemo(() => {
    const initialValue = initialValueRef.current;

    if (!initialValue) {
      return () => {
        const root = $getRoot();
        const paragraph = $createParagraphNode();
        root.append(paragraph);
      };
    }

    return () => {
      // Parse markdown string thành Lexical nodes
      $convertFromMarkdownString(initialValue, TRANSFORMERS);
    };
  }, []); // Empty dependency array để chỉ tạo một lần

  const editorConfig = {
    editorState,
    theme: TailwindTheme,
    namespace: "RichTextEditor",
    // Handling of errors during update
    onError(error) {
      throw error;
    },
    // Any custom nodes go here
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      CodeNode,
      CodeHighlightNode,
      TableNode,
      TableCellNode,
      TableRowNode,
      AutoLinkNode,
      LinkNode,
    ],
  };

  return (
    <LexicalComposer initialConfig={editorConfig}>
      <div className={`relative mx-auto my-6 w-full`}>
        <div className="rounded-lg border border-gray-200 bg-white">
          <ToolbarPlugin />
          <div className="relative border-t border-gray-100">
            <RichTextPlugin
              contentEditable={
                <ContentEditable
                  className="relative min-h-40 resize-none px-4 py-6 text-sm leading-6 text-gray-900 outline-none focus:ring-0"
                  style={{ tabSize: 1 }}
                />
              }
              placeholder={
                <div className="pointer-events-none absolute top-6 left-4 inline-block overflow-hidden text-sm text-gray-400 select-none">
                  {placeholder}
                </div>
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
            <OnChangePlugin
              onChange={(editorState: EditorState) => {
                editorState.read(() => {
                  const markdown = $convertToMarkdownString(TRANSFORMERS);
                  setMarkdownContent(markdown);
                });
              }}
            />
            <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
            <ListPlugin />
            <LinkPlugin />
            <CodeHighlightPlugin />
            <LinkClickPlugin />
          </div>
        </div>
      </div>
    </LexicalComposer>
  );
}
