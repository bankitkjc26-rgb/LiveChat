import { $convertFromMarkdownString, TRANSFORMERS } from "@lexical/markdown";
import { useRef } from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { ListItemNode, ListNode } from "@lexical/list";
import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import TailwindTheme from "./RichTextEditor/themes/TailwindTheme";
import CodeHighlightPlugin from "./RichTextEditor/plugins/CodeHighlightPlugin";
import LinkClickPlugin from "./RichTextEditor/plugins/LinkClickPlugin";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export default function MarkdownRenderer({ content, className = "" }: MarkdownRendererProps) {
  const initialValueRef = useRef(content);

  const editorState = () => {
    const initialValue = initialValueRef.current;

    if (!initialValue) {
      return;
    }

    // Parse markdown string thành Lexical nodes
    $convertFromMarkdownString(initialValue, TRANSFORMERS);
  };

  const editorConfig = {
    editorState,
    theme: TailwindTheme,
    namespace: "MarkdownRenderer",
    editable: false, // Chỉ đọc, không cho phép chỉnh sửa
    // Handling of errors during update
    onError(error) {
      console.error("MarkdownRenderer error:", error);
    },
    // Các nodes cần thiết cho markdown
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
      <div className={`prose prose-sm max-w-none break-words text-neutral-900 ${className}`}>
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              className="outline-none"
              readOnly={true}
              style={{
                tabSize: 1,
                // Ẩn cursor và selection
                caretColor: "transparent",
                userSelect: "text",
              }}
            />
          }
          placeholder={null}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <ListPlugin />
        <LinkPlugin />
        <CodeHighlightPlugin />
        <LinkClickPlugin />
      </div>
    </LexicalComposer>
  );
}
