// Import vanilla TypeScript widget với Singleton pattern
import ChatWidget from "./App";

// Declare global interface for window
declare global {
  interface Window {
    KLiveWidget: ChatWidget;
  }
}

const defaultConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_WIDGET_API_URL || "",
  iframeUrl: process.env.NEXT_PUBLIC_WIDGET_IFRAME_URL || "",
  allowedOrigin: process.env.NEXT_PUBLIC_WIDGET_ALLOWED_ORIGIN || "",
};

// Khởi tạo Singleton widget instance khi DOM ready
function initializeWidget(): void {
  // Sử dụng Singleton pattern - chỉ tạo 1 instance duy nhất
  window.KLiveWidget = ChatWidget.getInstance(defaultConfig);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeWidget);
} else {
  // DOM đã ready
  initializeWidget();
}
