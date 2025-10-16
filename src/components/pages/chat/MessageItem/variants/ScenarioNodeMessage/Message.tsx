import MarkdownRenderer from "@/components/shared/MarkdownRenderer";

interface Props {
  message: string;
}

export default function Message({ message }: Props) {
  // Kiểm tra xem message có chứa markdown syntax không
  const hasMarkdownSyntax = /(\*\*.*?\*\*|\*.*?\*|`.*?`|#{1,6}\s|^\s*[-*+]\s|^\s*\d+\.\s)/m.test(message);

  if (hasMarkdownSyntax) {
    // Render markdown content
    return <MarkdownRenderer content={message} />;
  }

  // Render text thường
  return <div className="break-words whitespace-pre-wrap text-neutral-900">{message}</div>;
}
