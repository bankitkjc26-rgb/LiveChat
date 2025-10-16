import { useRef } from "react";
import { Smile } from "lucide-react";
import { $createTextNode, $insertNodes } from "lexical";
import { useEmojiControl } from "@/components/providers/EmojiProvider";

interface EmojiPickerButtonProps {
  editor: any;
}

export function EmojiPickerButton({ editor }: EmojiPickerButtonProps) {
  const { toggle } = useEmojiControl();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();

    // Lấy vị trí thật của nút trên màn hình
    const x = rect.left + window.scrollX;
    const y = rect.bottom + window.scrollY + 5; // Thêm 5px margin

    toggle({
      x,
      y,
      cb: (emoji) => {
        editor.update(() => {
          $insertNodes([$createTextNode(emoji.emoji)]);
        });
      },
    });
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={handleClick}
        className="flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-2.5 transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed"
        aria-label="Insert Emoji"
      >
        <Smile className="h-4 w-4" />
      </button>
    </div>
  );
}
