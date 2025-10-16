"use client";

import type { EmojiClickData } from "emoji-picker-react";
import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const EmojiPickerClient = dynamic(() => import("emoji-picker-react"), {
  ssr: false,
});

type EmojiCallback = (emoji: EmojiClickData) => void;

type EmojiContextType = {
  show: boolean;
  x: number;
  y: number;
};

const EmojiContext = createContext<EmojiContextType | null>(null);

type OpenPayload = {
  x: number;
  y: number;
  cb: (emoji: EmojiClickData) => void;
};

type EmojiControlContextType = {
  toggle: (payload: OpenPayload) => void;
};

const EmojiControlContext = createContext<EmojiControlContextType | null>(null);

export const EmojiProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<EmojiContextType>({
    show: false,
    x: 0,
    y: 0,
  });
  const cbRef = useRef<EmojiCallback | null>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  const toggle = (payload: OpenPayload) => {
    if (state.show) {
      close();
    } else {
      open(payload);
    }
  };

  const open = (payload: OpenPayload) => {
    // Kích thước của emoji picker
    const pickerWidth = 350;
    const pickerHeight = 400;

    // Kích thước viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Tính toán vị trí tối ưu
    let x = payload.x;
    let y = payload.y;

    // Kiểm tra và điều chỉnh vị trí theo chiều ngang
    if (x + pickerWidth > viewportWidth) {
      // Nếu picker bị tràn ra ngoài bên phải, hiển thị bên trái
      x = payload.x - pickerWidth;
    }

    // Đảm bảo không bị âm (ra ngoài bên trái)
    if (x < 0) {
      x = 10; // Margin nhỏ từ cạnh trái
    }

    // Kiểm tra và điều chỉnh vị trí theo chiều dọc
    if (y + pickerHeight > viewportHeight) {
      // Nếu picker bị tràn ra ngoài dưới, hiển thị phía trên
      y = payload.y - pickerHeight;
    }

    // Đảm bảo không bị âm (ra ngoài phía trên)
    if (y < 0) {
      y = 10; // Margin nhỏ từ cạnh trên
    }

    setState({
      show: true,
      x,
      y,
    });
    cbRef.current = payload.cb;
  };

  const close = () => {
    setState({
      show: false,
      x: 0,
      y: 0,
    });
    cbRef.current = null;
  };

  const handleEmojiClick = useCallback((emoji: EmojiClickData) => {
    if (!emoji || !cbRef.current) return;
    cbRef.current(emoji);
    close();
  }, []);

  // Xử lý click bên ngoài để đóng emoji picker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (state.show && pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        close();
      }
    };

    if (state.show) {
      // Delay nhỏ để tránh đóng ngay khi click button
      const timeoutId = setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside);
      }, 100);

      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [state.show]);

  // Xử lý phím Escape để đóng emoji picker
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && state.show) {
        close();
      }
    };

    if (state.show) {
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [state.show]);

  return (
    <EmojiContext.Provider value={state}>
      <EmojiControlContext.Provider value={{ toggle }}>
        {children}
        <div
          className="absolute top-0 left-0 z-999 h-full w-full overflow-hidden bg-transparent"
          style={{ display: state.show ? "block" : "none" }}
        >
          <div
            ref={pickerRef}
            className="absolute rounded-lg border border-gray-200 bg-white shadow-xl"
            style={{
              position: "fixed",
              top: state.y,
              left: state.x,
              display: state.show ? "block" : "none",
              zIndex: 9999,
              maxWidth: "350px",
              maxHeight: "400px",
            }}
          >
            <EmojiPickerClient
              onEmojiClick={handleEmojiClick}
              width={350}
              height={400}
              searchDisabled={false}
              skinTonesDisabled={true}
              previewConfig={{
                showPreview: false,
              }}
            />
          </div>
        </div>
      </EmojiControlContext.Provider>
    </EmojiContext.Provider>
  );
};

export const useEmoji = () => {
  const context = useContext(EmojiContext);
  if (!context) throw new Error("useEmoji must be used within a EmojiProvider");
  return context;
};

export const useEmojiControl = () => {
  const context = useContext(EmojiControlContext);
  if (!context) throw new Error("useEmojiControl must be used within a EmojiProvider");
  return context;
};
