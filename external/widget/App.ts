// Vanilla TypeScript Widget - Singleton Pattern
import { IChatWidget } from "./types/widget.types";
import { StateManager } from "./managers/StateManager";
import { DOMManager } from "./managers/DOMManager";
import { AnimationManager } from "./managers/AnimationManager";
import { MessageHandler } from "./managers/MessageHandler";
import { APIService } from "./services/APIService";

class ChatWidget implements IChatWidget {
  private static instance: ChatWidget;

  // Managers
  private stateManager: StateManager;
  private domManager: DOMManager;
  private animationManager: AnimationManager;
  private messageHandler: MessageHandler;
  private apiService: APIService;

  private constructor(config: { iframeUrl: string; apiBaseUrl: string; allowedOrigin: string }) {
    // Khởi tạo các managers
    this.stateManager = StateManager.getInstance();
    this.domManager = DOMManager.getInstance();
    this.animationManager = AnimationManager.getInstance();
    this.messageHandler = MessageHandler.getInstance();
    this.apiService = APIService.getInstance();

    this.domManager.setIframeUrl(config.iframeUrl);
    this.apiService.setBaseUrl(config.apiBaseUrl);
    this.messageHandler.setAllowedOrigin(config.allowedOrigin);

    this.init();
  }

  public static getInstance(config: { iframeUrl: string; apiBaseUrl: string; allowedOrigin: string }): ChatWidget {
    if (!ChatWidget.instance) {
      ChatWidget.instance = new ChatWidget(config);
    }

    return ChatWidget.instance;
  }

  private init(): void {
    // Đợi DOM ready
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.mount());
    } else {
      this.mount();
    }
  }

  private async mount(): Promise<void> {
    // B1: Lấy setting từ API
    const widgetSetting = await this.apiService.getWidgetSettingPublic();

    if (!widgetSetting) {
      return;
    }

    this.domManager.createElement(widgetSetting);
    this.attachEventListeners();
    this.stateManager.setMounted(true);

    console.log("🎉 Widget mounted successfully!");
  }

  private attachEventListeners(): void {
    this.domManager.addClickListener(() => this.toggleWidget());
    this.messageHandler.setupEventListener(() => this.closeWidget());
  }

  private toggleWidget(): void {
    this.stateManager.toggleOpen();
    this.animationManager.updateUI();
  }

  private closeWidget(): void {
    this.stateManager.setOpen(false);
    this.animationManager.updateUI();
  }

  // Public API
  public open(): void {
    this.stateManager.setOpen(true);
    this.animationManager.updateUI();
  }

  public close(): void {
    this.closeWidget();
  }

  public toggle(): void {
    this.toggleWidget();
  }

  public isOpen(): boolean {
    return this.stateManager.isOpen();
  }
}

// Export cho global usage
export default ChatWidget;
