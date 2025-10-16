"use client";

import { useState } from "react";
import { Smile } from "lucide-react";
import EmojiPicker from "emoji-picker-react";
import { EmojiButtonProps } from "./types";

export const EmojiButton = ({ onEmojiSelect }: EmojiButtonProps) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [screenSize] = useState({
    width: Math.min(window.innerWidth - 20, 350),
    height: Math.min(window.innerHeight - 100, 450),
  });

  const handleEmojiClick = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiSelect = (emojiData: any) => {
    onEmojiSelect(emojiData.emoji);
  };

  return (
    <div>
      <button
        className="text-primary hover:bg-primary/10 flex items-center justify-center rounded border p-2"
        title="Emoji"
        onClick={handleEmojiClick}
      >
        <Smile className="h-full w-full" />
      </button>

      {showEmojiPicker && (
        <div className="absolute bottom-[100%] left-2 z-50 sm:left-4">
          <div className="pb-2">
            <EmojiPicker
              onEmojiClick={handleEmojiSelect}
              lazyLoadEmojis
              width={Math.min(screenSize.width, window.innerWidth - 40)}
              height={Math.min(screenSize.height, window.innerHeight - 120)}
            />
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {showEmojiPicker && <div className="fixed inset-0 z-40" onClick={() => setShowEmojiPicker(false)} />}
    </div>
  );
};
