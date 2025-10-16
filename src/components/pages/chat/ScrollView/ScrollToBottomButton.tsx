import { cn } from "@/lib/utils";
import React from "react";
import { ChevronDown } from "lucide-react";

export type ScrollToBottomButtonHandle = {
  show: () => void;
  hide: () => void;
};

type ScrollToBottomButtonProps = {
  show: boolean;
  onClick: () => void;
};

const ScrollToBottomButton = React.forwardRef<ScrollToBottomButtonHandle, ScrollToBottomButtonProps>(
  function ScrollToBottomButton({ show = false, onClick }, ref) {
    const [isShow, setIsShow] = React.useState(false);

    React.useImperativeHandle(
      ref,
      () => ({
        show: () => {
          setIsShow(true);
        },
        hide: () => {
          setIsShow(false);
        },
      }),
      [],
    );

    if (!isShow || !show) return null;

    return (
      <div className="pointer-events-none absolute right-0 bottom-4 left-0">
        <div className="pointer-events-auto flex justify-center">
          <button
            type="button"
            onClick={() => {
              setIsShow(false);
              onClick();
            }}
            className={cn(
              "group bg-primary/50 hover:bg-primary/90 flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl",
            )}
          >
            <ChevronDown className="h-5 text-white transition-transform duration-200" />
            <span className="sr-only">Xuống cuối</span>
          </button>
        </div>
      </div>
    );
  },
);

export default ScrollToBottomButton;
