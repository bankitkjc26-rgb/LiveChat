import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";

export default function LinkClickPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const linkElement = target.closest("a[href]");

      if (linkElement) {
        const href = linkElement.getAttribute("href");
        if (href && (href.startsWith("http://") || href.startsWith("https://"))) {
          // Mở link trong tab mới
          window.open(href, "_blank", "noopener,noreferrer");
          event.preventDefault();
        }
      }
    };

    // Thêm event listener cho click
    const rootElement = editor.getRootElement();
    if (rootElement) {
      rootElement.addEventListener("click", handleClick);

      return () => {
        rootElement.removeEventListener("click", handleClick);
      };
    }
  }, [editor]);

  return null;
}
