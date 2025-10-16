"use client";

import { cn } from "@/lib/utils";
import React from "react";
import ScrollToBottomButton, { ScrollToBottomButtonHandle } from "./ScrollToBottomButton";

export type ScrollViewHandle = {
  scrollToBottom: () => void;
  isNearBottom: () => boolean;
};

export type ScrollViewProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /**
   * Gọi khi chạm gần đỉnh (cuộn lên) để tải trang trước
   */
  onLoadPrev?: () => Promise<any>;
  /**
   * Gọi khi chạm gần đáy (cuộn xuống) để tải trang tiếp theo
   */
  onLoadNext?: () => Promise<any>;
  /**
   * Có còn dữ liệu trang trước không
   */
  hasPrev?: boolean;
  /**
   * Có còn dữ liệu trang tiếp theo không
   */
  hasNext?: boolean;
  /**
   * Cờ đang tải trang trước (để chống double-call)
   */
  isLoadingPrev?: boolean;
  /**
   * Cờ đang tải trang tiếp theo (để chống double-call)
   */
  isLoadingNext?: boolean;
  /**
   * Khoảng cách (px) từ mép trên/dưới để bắt đầu tải
   */
  threshold?: number;
  /**
   * Giữ vị trí cuộn ổn định khi prepend dữ liệu ở đầu danh sách
   */
  preserveScrollOnPrepend?: boolean;
  /**
   * Hiện nút scroll-to-bottom khi người dùng cuộn rời đáy
   */
  showScrollToBottomButton?: boolean;
  /**
   * Khoảng cách (px) từ mép trên/dưới để bắt đầu hiện nút scroll-to-bottom
   */
  scrollToBottomThreshold?: number;

  /**
   * Tùy biến tự động cuốn xuống cuối khi lần đầu có nội dung
   */
  autoScrollToBottomWhenFirstChildren?: boolean;
  /**
   * Đảo ngược thứ tự children bằng flex-col-reverse (cho message list)
   */
  revert?: boolean;
};

export const ScrollView = React.forwardRef<ScrollViewHandle, ScrollViewProps>(function ScrollView(
  {
    children,
    className,
    style,
    onLoadPrev,
    onLoadNext,
    hasPrev = true,
    hasNext = true,
    isLoadingPrev = false,
    isLoadingNext = false,
    threshold = 120,
    preserveScrollOnPrepend = true,
    showScrollToBottomButton = false,
    scrollToBottomThreshold = 300,
    revert = false,
  },
  ref,
) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  // Ref to scroll-to-bottom button
  const scrollToBottomButtonRef = React.useRef<ScrollToBottomButtonHandle | null>(null);

  // Expose imperative API
  React.useImperativeHandle(
    ref,
    () => ({
      scrollToBottom: () => {
        const el = containerRef.current;
        if (!el) return;

        if (revert) {
          // Với flex-col-reverse: scrollTo scrollHeight để đến cuối scroll container (= bottom)
          if (typeof el.scrollTo === "function") {
            el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
          } else {
            el.scrollTop = el.scrollHeight;
          }
        } else {
          // Normal scroll behavior
          if (typeof el.scrollTo === "function") {
            el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
          } else {
            el.scrollTop = el.scrollHeight;
          }
        }
      },

      isNearBottom: () => {
        const el = containerRef.current;
        if (!el) return false;

        const { scrollTop, scrollHeight, clientHeight } = el;

        if (revert) {
          // Với flex-col-reverse: scrollTop cao = gần cuối scroll container = gần bottom thực sự
          const distanceFromBottom = scrollTop < 0 ? -scrollTop : scrollTop;
          return distanceFromBottom <= threshold;
        } else {
          // Normal scroll behavior
          const distanceToBottom = scrollHeight - (scrollTop + clientHeight);
          return distanceToBottom <= threshold;
        }
      },
    }),
    [threshold, revert],
  );

  // Dùng để chặn gọi lặp khi đang xử lý
  const isHandlingPrevRef = React.useRef(false);
  const isHandlingNextRef = React.useRef(false);

  const handleLoadPrev = React.useCallback(async () => {
    if (!onLoadPrev || !hasPrev) return;
    if (isLoadingPrev || isHandlingPrevRef.current) return;

    const container = containerRef.current;
    isHandlingPrevRef.current = true;

    let prevScrollTop = 0;
    let prevScrollHeight = 0;
    if (container && preserveScrollOnPrepend) {
      prevScrollTop = container.scrollTop;
      prevScrollHeight = container.scrollHeight;
    }

    try {
      await onLoadPrev();
    } finally {
      if (container && preserveScrollOnPrepend) {
        requestAnimationFrame(() => {
          const newScrollHeight = container.scrollHeight;
          const delta = newScrollHeight - prevScrollHeight;
          container.scrollTop = prevScrollTop + delta;
        });
      }
      isHandlingPrevRef.current = false;
    }
  }, [onLoadPrev, hasPrev, isLoadingPrev, preserveScrollOnPrepend]);

  const handleLoadNext = React.useCallback(async () => {
    if (!onLoadNext || !hasNext) return;
    if (isLoadingNext || isHandlingNextRef.current) return;

    const container = containerRef.current;
    isHandlingNextRef.current = true;

    let prevScrollTop = 0;
    if (container && preserveScrollOnPrepend) {
      prevScrollTop = container.scrollTop;
    }

    try {
      await onLoadNext();
    } finally {
      if (container && preserveScrollOnPrepend) {
        requestAnimationFrame(() => {
          // Giữ nguyên vị trí cuộn tuyệt đối khi tải tin nhắn mới
          container.scrollTop = prevScrollTop;
        });
      }
      isHandlingNextRef.current = false;
    }
  }, [onLoadNext, hasNext, isLoadingNext, preserveScrollOnPrepend]);

  // Ràng buộc cuộn: phát hiện khi gần đỉnh/đáy theo threshold
  const scrollRafRef = React.useRef<number | null>(null);
  const onScroll = React.useCallback(() => {
    if (scrollRafRef.current) return;

    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const el = containerRef.current;
      if (!el) return;
      const { scrollTop, scrollHeight, clientHeight } = el;
      const isScrollable = scrollHeight > clientHeight + 1;
      if (!isScrollable) return;

      if (revert) {
        const distanceFromBottom = scrollTop < 0 ? -scrollTop : scrollTop;

        const isShow = distanceFromBottom > scrollToBottomThreshold;
        if (scrollToBottomButtonRef.current) {
          if (isShow) {
            scrollToBottomButtonRef.current.show();
          } else {
            scrollToBottomButtonRef.current.hide();
          }
        }

        const distanceFromTop = scrollHeight - (distanceFromBottom + clientHeight);

        // scrollTop nhỏ (gần đầu của scroll container) -> có thể load prev
        // scrollTop lớn (gần cuối của scroll container) -> có thể load next
        if (distanceFromBottom <= threshold) {
          // Gần đầu scroll container -> load prev (tin nhắn cũ hơn)
          void handleLoadPrev();
        } else if (distanceFromTop <= threshold) {
          // Gần cuối scroll container -> load next (tin nhắn mới hơn)
          void handleLoadNext();
        }
      } else {
        // Normal behavior
        const distanceToBottom = scrollHeight - (scrollTop + clientHeight);

        // xác định có rời đáy không để hiện nút
        const isShow = distanceToBottom > scrollToBottomThreshold;
        if (scrollToBottomButtonRef.current) {
          if (isShow) {
            scrollToBottomButtonRef.current.show();
          } else {
            scrollToBottomButtonRef.current.hide();
          }
        }

        // gần đỉnh -> load prev
        if (scrollTop <= threshold) {
          void handleLoadPrev();
        } else if (distanceToBottom <= threshold) {
          // gần đáy -> load next
          void handleLoadNext();
        }
      }
    });
  }, [handleLoadPrev, handleLoadNext, threshold, scrollToBottomThreshold, revert]);

  // Cleanup rAF khi unmount
  React.useEffect(() => {
    return () => {
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  // Theo dõi thay đổi kích thước/nội dung để cập nhật trạng thái nút
  // React.useEffect(() => {
  //   const el = containerRef.current;
  //   if (!el) return;

  //   const recompute = () => {
  //     if (revert) {
  //       // Với flex-col-reverse: scrollTop > threshold nghĩa là đã rời khỏi bottom
  //       const isShow = el.scrollTop > scrollToBottomThreshold;
  //       if (scrollToBottomButtonRef.current) {
  //         if (isShow) {
  //           scrollToBottomButtonRef.current.show();
  //         } else {
  //           scrollToBottomButtonRef.current.hide();
  //         }
  //       }
  //     } else {
  //       // Normal behavior
  //       const distanceToBottom = el.scrollHeight - (el.scrollTop + el.clientHeight);
  //       const isShow = distanceToBottom > scrollToBottomThreshold;
  //       if (scrollToBottomButtonRef.current) {
  //         if (isShow) {
  //           scrollToBottomButtonRef.current.show();
  //         } else {
  //           scrollToBottomButtonRef.current.hide();
  //         }
  //       }
  //     }
  //   };

  //   let resizeObserver: ResizeObserver | null = null;
  //   if (typeof ResizeObserver !== "undefined") {
  //     resizeObserver = new ResizeObserver(recompute);
  //     resizeObserver.observe(el);
  //   }

  //   let mutationObserver: MutationObserver | null = null;
  //   if (typeof MutationObserver !== "undefined") {
  //     mutationObserver = new MutationObserver(recompute);
  //     mutationObserver.observe(el, { childList: true, subtree: true });
  //   }

  //   // lần đầu
  //   requestAnimationFrame(recompute);

  //   return () => {
  //     if (resizeObserver) resizeObserver.disconnect();
  //     if (mutationObserver) mutationObserver.disconnect();
  //   };
  // }, [scrollToBottomThreshold, revert]);

  return (
    <div className="relative h-full w-full">
      <div
        ref={containerRef}
        onScroll={onScroll}
        className={cn("h-full w-full", revert ? "flex flex-col-reverse" : "flex flex-col", className)}
        style={{ overflowY: "auto", overscrollBehavior: "contain", ...style }}
      >
        {children}
      </div>
      <ScrollToBottomButton
        show={showScrollToBottomButton}
        ref={scrollToBottomButtonRef}
        onClick={() => {
          const el = containerRef.current;
          if (!el) return;

          if (revert) {
            // Với flex-col-reverse: scrollTo scrollHeight để đến cuối scroll container (= bottom)
            if (typeof el.scrollTo === "function") {
              el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
            } else {
              el.scrollTop = el.scrollHeight;
            }
          } else {
            // Normal scroll behavior
            if (typeof el.scrollTo === "function") {
              el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
            } else {
              el.scrollTop = el.scrollHeight;
            }
          }
        }}
      />
    </div>
  );
});

export default ScrollView;
