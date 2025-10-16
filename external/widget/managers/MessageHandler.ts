import { MessageData, WidgetEventType, WidgetActionType } from "../types/widget.types";

// Singleton Message Handler
export class MessageHandler {
  private static instance: MessageHandler;
  private allowedOrigin: string | null;

  private constructor() {
    this.allowedOrigin = null;
  }

  public static getInstance(): MessageHandler {
    if (!MessageHandler.instance) {
      MessageHandler.instance = new MessageHandler();
    }
    return MessageHandler.instance;
  }

  public setAllowedOrigin(origin: string): void {
    this.allowedOrigin = origin;
  }

  public handleMessage(event: MessageEvent, onCloseWidget: () => void): void {
    // Kiểm tra origin để bảo mật
    console.log("event.origin", event.origin);
    console.log("this.allowedOrigin", this.allowedOrigin);
    if (event.origin !== this.allowedOrigin) return;

    console.log("Nhận từ iframe:", event.data);

    // Xử lý các message types
    this.processMessage(event.data, onCloseWidget);
  }

  private processMessage(data: any, onCloseWidget: () => void): void {
    if (!data || typeof data !== "object") return;

    const messageData = data as MessageData;

    console.log("Processing message:", messageData);

    switch (messageData.type as WidgetEventType) {
      case "WIDGET_EVENT":
        this.handleWidgetEvent(messageData, onCloseWidget);
        break;
      case "CLOSE_WIDGET":
        console.log("Closing widget due to message from iframe");
        onCloseWidget();
        break;
      default:
        // Xử lý message khác
        console.log("Unknown message type:", messageData.type);
        break;
    }
  }

  private handleWidgetEvent(data: MessageData, onCloseWidget: () => void): void {
    switch (data.action as WidgetActionType) {
      case "NEW_MESSAGE":
        console.log("Tin nhắn mới:", data.data);
        this.onNewMessage(data.data);
        break;
      case "CLOSE_WIDGET":
        console.log("Closing widget due to CLOSE_WIDGET action:", data.data);
        onCloseWidget();
        break;
      default:
        console.log("Unknown widget action:", data.action);
        break;
    }
  }

  private onNewMessage(messageData: any): void {
    // Xử lý tin nhắn mới
    // Có thể emit event hoặc callback để thông báo
    console.log("Processing new message:", messageData);
  }

  public setupEventListener(onCloseWidget: () => void): void {
    window.addEventListener("message", (event) => {
      this.handleMessage(event, onCloseWidget);
    });
  }

  public removeEventListener(): void {
    // Note: Cần lưu reference của function để remove được
    // Để đơn giản, có thể implement flag để ignore messages
  }

  public sendMessageToIframe(message: MessageData): void {
    // Gửi message tới iframe nếu cần
    if (!this.allowedOrigin) return;
    const iframe = document.querySelector("iframe");
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(message, this.allowedOrigin);
    }
  }
}
