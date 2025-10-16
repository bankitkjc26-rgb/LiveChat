import MarkdownRenderer from "@/components/shared/MarkdownRenderer";

export default function TextMessage({ text }: { text: string; variant: "own" | "other" }) {
  // Kiểm tra xem text có chứa markdown syntax không
  const hasMarkdownSyntax = /(\*\*.*?\*\*|\*.*?\*|`.*?`|#{1,6}\s|^\s*[-*+]\s|^\s*\d+\.\s)/m.test(text);

  if (hasMarkdownSyntax) {
    // Render markdown content
    return <MarkdownRenderer content={text} />;
  }

  // Render text thường
  return <div className="break-words whitespace-pre-wrap text-neutral-900">{text}</div>;
}
